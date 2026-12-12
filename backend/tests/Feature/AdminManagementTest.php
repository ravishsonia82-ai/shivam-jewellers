<?php

namespace Tests\Feature;

use App\Models\Admin;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AdminManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_unauthenticated_requests_cannot_manage_admins(): void
    {
        $this->getJson('/api/admins')->assertUnauthorized();
    }

    public function test_me_returns_the_authenticated_admin(): void
    {
        $token = $this->loginAs('owner');

        $this->withHeader('X-Admin-Token', $token)
            ->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('username', 'owner')
            ->assertJsonPath('password', 'secret123')
            ->assertJsonMissing(['password_hash']);
    }

    public function test_an_authenticated_admin_can_create_a_new_admin(): void
    {
        $token = $this->loginAs('owner');

        $response = $this->withHeader('X-Admin-Token', $token)
            ->postJson('/api/admins', [
                'name' => 'New Admin',
                'username' => 'new-admin',
                'email' => 'new@example.com',
                'password' => 'strong-pass',
            ]);

        $response->assertCreated()
            ->assertJsonPath('username', 'new-admin')
            ->assertJsonPath('password', 'strong-pass')
            ->assertJsonMissing(['password_hash']);

        $admin = Admin::query()->where('username', 'new-admin')->firstOrFail();

        $this->assertSame('strong-pass', $admin->password);
        $this->assertTrue(Hash::check('strong-pass', $admin->password_hash));

        $this->postJson('/api/auth/login', [
            'email' => 'new-admin',
            'password' => 'strong-pass',
        ])->assertOk();
    }

    public function test_duplicate_admin_ids_are_rejected_case_insensitively(): void
    {
        $token = $this->loginAs('owner');

        $this->withHeader('X-Admin-Token', $token)
            ->postJson('/api/admins', [
                'username' => 'OWNER',
                'password' => 'strong-pass',
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors('username');
    }

    public function test_a_login_id_cannot_collide_with_another_admins_email(): void
    {
        $token = $this->loginAs('owner');

        Admin::factory()->create([
            'username' => 'someone',
            'email' => 'shared@example.com',
            'password' => 'secret123',
        ]);

        $this->withHeader('X-Admin-Token', $token)
            ->postJson('/api/admins', [
                'username' => 'shared@example.com',
                'password' => 'strong-pass',
            ])
            ->assertStatus(422)
            ->assertJsonValidationErrors('username');
    }

    public function test_an_admin_can_update_another_admins_password(): void
    {
        $token = $this->loginAs('owner');

        $staff = Admin::factory()->create([
            'username' => 'staff',
            'email' => null,
            'password' => 'old-pass',
        ]);

        $this->withHeader('X-Admin-Token', $token)
            ->putJson("/api/admins/{$staff->id}", ['password' => 'new-pass'])
            ->assertOk();

        $this->postJson('/api/auth/login', [
            'email' => 'staff',
            'password' => 'new-pass',
        ])->assertOk();
    }

    public function test_an_admin_cannot_delete_their_own_account(): void
    {
        $admin = Admin::factory()->create([
            'username' => 'owner',
            'email' => null,
            'password' => 'secret123',
        ]);

        $token = $this->postJson('/api/auth/login', [
            'email' => 'owner',
            'password' => 'secret123',
        ])->json('token');

        $this->withHeader('X-Admin-Token', $token)
            ->deleteJson("/api/admins/{$admin->id}")
            ->assertStatus(422);

        $this->assertDatabaseHas('admins', ['id' => $admin->id]);
    }

    public function test_an_admin_can_delete_another_admin(): void
    {
        $token = $this->loginAs('owner');

        $staff = Admin::factory()->create([
            'username' => 'staff',
            'email' => null,
            'password' => 'secret123',
        ]);

        $this->withHeader('X-Admin-Token', $token)
            ->deleteJson("/api/admins/{$staff->id}")
            ->assertOk();

        $this->assertDatabaseMissing('admins', ['id' => $staff->id]);
    }

    private function loginAs(string $username, string $password = 'secret123'): string
    {
        Admin::factory()->create([
            'username' => $username,
            'email' => null,
            'password' => $password,
        ]);

        return $this->postJson('/api/auth/login', [
            'email' => $username,
            'password' => $password,
        ])->json('token');
    }
}
