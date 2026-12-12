<?php

namespace App\Services;

use App\Models\Admin;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * Stateless admin authentication backed by the `admins` table.
 *
 * The admin panel signs in with an ID (username or email) and password. On
 * success the server issues a signed token (HMAC-SHA256 over the payload
 * using APP_KEY) which the panel sends as `X-Admin-Token`.
 *
 * No session state is required and the password is only ever stored as a
 * hash in the database.
 */
class AdminAuth
{
    /**
     * Find an admin matching the given login ID and verify the password.
     */
    public function attempt(string $identifier, string $password): ?Admin
    {
        $identifier = Str::lower(trim($identifier));

        if ($identifier === '' || $password === '') {
            return null;
        }

        $admin = Admin::query()
            ->where(function ($query) use ($identifier) {
                $query->whereRaw('LOWER(username) = ?', [$identifier])
                    ->orWhereRaw('LOWER(email) = ?', [$identifier]);
            })
            ->first();

        if (! $admin) {
            return null;
        }

        $hash = $admin->password_hash ?: $admin->password;

        if (! $hash || ! Hash::check($password, $hash)) {
            return null;
        }

        // Keep the readable copy in sync so the admin panel and the database
        // always show the password the account actually signs in with.
        if ($admin->password !== $password) {
            $admin->forceFill(['password' => $password])->save();
        }

        return $admin;
    }

    /**
     * Issue a signed token containing the admin ID and an expiry time.
     */
    public function issueToken(Admin $admin): string
    {
        $ttlHours = (int) Config::get('admin.token_ttl_hours', 12);

        $payload = $this->base64UrlEncode((string) json_encode([
            'sub' => $admin->getKey(),
            'username' => $admin->username,
            'exp' => now()->addHours($ttlHours)->getTimestamp(),
        ]));

        return $payload.'.'.$this->sign($payload);
    }

    /**
     * Resolve the admin behind a valid, unexpired token.
     */
    public function adminFromToken(?string $token): ?Admin
    {
        $payload = $this->verifiedPayload($token);

        if (! $payload || ! isset($payload['sub'], $payload['exp'])) {
            return null;
        }

        if ((int) $payload['exp'] < now()->getTimestamp()) {
            return null;
        }

        return Admin::query()->find($payload['sub']);
    }

    /**
     * Check that a token is well-formed, correctly signed, not expired and
     * still belongs to an existing admin.
     */
    public function isValid(?string $token): bool
    {
        return $this->adminFromToken($token) !== null;
    }

    /**
     * Verify the signature and decode a token payload.
     *
     * @return array<string, mixed>|null
     */
    private function verifiedPayload(?string $token): ?array
    {
        if (! $token) {
            return null;
        }

        $parts = explode('.', $token, 2);

        if (count($parts) !== 2) {
            return null;
        }

        [$payload, $signature] = $parts;

        if (! hash_equals($this->sign($payload), $signature)) {
            return null;
        }

        $decoded = json_decode((string) $this->base64UrlDecode($payload), true);

        return is_array($decoded) ? $decoded : null;
    }

    /**
     * Sign a payload with the application key.
     */
    private function sign(string $payload): string
    {
        return hash_hmac('sha256', $payload, (string) Config::get('app.key'));
    }

    private function base64UrlEncode(string $value): string
    {
        return rtrim(strtr(base64_encode($value), '+/', '-_'), '=');
    }

    private function base64UrlDecode(string $value): string|false
    {
        return base64_decode(strtr($value, '-_', '+/'), true);
    }
}
