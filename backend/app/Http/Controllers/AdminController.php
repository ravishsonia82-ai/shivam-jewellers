<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AdminController extends Controller
{
    /**
     * List every admin account.
     */
    public function index(): JsonResponse
    {
        $admins = Admin::query()
            ->orderBy('id')
            ->get()
            ->map(fn (Admin $admin) => $this->present($admin));

        return response()->json($admins);
    }

    /**
     * Return the currently signed-in admin.
     */
    public function me(Request $request): JsonResponse
    {
        $admin = $request->attributes->get('admin');

        if (! $admin instanceof Admin) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        return response()->json($this->present($admin));
    }

    /**
     * Create a new admin account.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['nullable', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255'],
            'email' => ['nullable', 'email', 'max:255'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $username = Str::lower(trim($validated['username']));
        $email = $this->normalizeEmail($validated['email'] ?? null);

        $this->ensureIdentifierIsAvailable($username, $email);

        $admin = Admin::create([
            'name' => $validated['name'] ?? null,
            'username' => $username,
            'email' => $email,
            'password' => $validated['password'],
        ]);

        return response()->json($this->present($admin), 201);
    }

    /**
     * Update an existing admin account. The password is optional so the
     * current one can be kept.
     */
    public function update(Request $request, Admin $admin): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'nullable', 'string', 'max:255'],
            'username' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => ['sometimes', 'nullable', 'email', 'max:255'],
            'password' => ['sometimes', 'nullable', 'string', 'min:8'],
        ]);

        $changes = [];

        if (array_key_exists('name', $validated)) {
            $changes['name'] = $validated['name'];
        }

        if (array_key_exists('username', $validated)) {
            $username = Str::lower(trim($validated['username']));
            $email = $this->normalizeEmail(
                array_key_exists('email', $validated) ? $validated['email'] : $admin->email
            );

            $this->ensureIdentifierIsAvailable($username, $email, $admin);

            $changes['username'] = $username;
            $changes['email'] = $email;
        } elseif (array_key_exists('email', $validated)) {
            $email = $this->normalizeEmail($validated['email']);

            $this->ensureIdentifierIsAvailable($admin->username, $email, $admin);

            $changes['email'] = $email;
        }

        if (! empty($validated['password'])) {
            $changes['password'] = $validated['password'];
        }

        $admin->update($changes);

        return response()->json($this->present($admin->refresh()));
    }

    /**
     * Delete an admin account. Admins cannot delete themselves, and the last
     * remaining account is always kept.
     */
    public function destroy(Request $request, Admin $admin): JsonResponse
    {
        $current = $request->attributes->get('admin');

        if ($current instanceof Admin && $current->is($admin)) {
            return response()->json(['error' => 'You cannot delete your own account.'], 422);
        }

        if (Admin::query()->count() <= 1) {
            return response()->json(['error' => 'At least one admin account is required.'], 422);
        }

        $admin->delete();

        return response()->json(['deleted' => true]);
    }

    /**
     * @return array<string, mixed>
     */
    private function present(Admin $admin): array
    {
        return [
            'id' => $admin->id,
            'name' => $admin->name,
            'username' => $admin->username,
            'email' => $admin->email,
            'password' => $admin->password,
            'created_at' => $admin->created_at?->toISOString(),
        ];
    }

    private function normalizeEmail(?string $email): ?string
    {
        if ($email === null) {
            return null;
        }

        $email = Str::lower(trim($email));

        return $email === '' ? null : $email;
    }

    /**
     * Ensure the login ID and optional email are not already in use.
     */
    private function ensureIdentifierIsAvailable(string $username, ?string $email, ?Admin $ignore = null): void
    {
        $baseQuery = fn () => Admin::query()
            ->when($ignore, fn ($builder) => $builder->whereKeyNot($ignore->getKey()));

        $conflicts = fn (string $value) => $baseQuery()
            ->where(function ($query) use ($value) {
                $query->whereRaw('LOWER(username) = ?', [$value])
                    ->orWhereRaw('LOWER(email) = ?', [$value]);
            })
            ->exists();

        if ($conflicts($username)) {
            throw ValidationException::withMessages([
                'username' => 'This admin ID is already taken.',
            ]);
        }

        if ($email !== null && $conflicts($email)) {
            throw ValidationException::withMessages([
                'email' => 'This email is already used by another admin.',
            ]);
        }
    }
}
