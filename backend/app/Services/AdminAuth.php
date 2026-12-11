<?php

namespace App\Services;

use Illuminate\Support\Facades\Config;

/**
 * Stateless admin authentication.
 *
 * The admin panel signs in with an email + password that are checked against
 * config/admin.php. On success the server issues a signed token (HMAC-SHA256
 * over the payload using APP_KEY) which the panel sends as `X-Admin-Token`.
 *
 * No session or database state is required, and the admin password never
 * needs to be shipped in the frontend bundle.
 */
class AdminAuth
{
    /**
     * Validate the credentials against the configured admin account.
     */
    public function attempt(string $email, string $password): bool
    {
        $expectedEmail = (string) Config::get('admin.email', '');
        $expectedPassword = (string) Config::get('admin.password', '');

        return hash_equals(strtolower($expectedEmail), strtolower(trim($email)))
            && hash_equals($expectedPassword, $password);
    }

    /**
     * Issue a signed token containing the admin email and an expiry time.
     */
    public function issueToken(): string
    {
        $ttlHours = (int) Config::get('admin.token_ttl_hours', 12);

        $payload = $this->base64UrlEncode((string) json_encode([
            'email' => Config::get('admin.email'),
            'exp' => now()->addHours($ttlHours)->getTimestamp(),
        ]));

        return $payload.'.'.$this->sign($payload);
    }

    /**
     * Check that a token is well-formed, correctly signed and not expired.
     */
    public function isValid(?string $token): bool
    {
        if (! $token) {
            return false;
        }

        $parts = explode('.', $token, 2);

        if (count($parts) !== 2) {
            return false;
        }

        [$payload, $signature] = $parts;

        if (! hash_equals($this->sign($payload), $signature)) {
            return false;
        }

        $decoded = json_decode((string) $this->base64UrlDecode($payload), true);

        if (! is_array($decoded) || ! isset($decoded['exp'])) {
            return false;
        }

        return (int) $decoded['exp'] >= now()->getTimestamp();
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
