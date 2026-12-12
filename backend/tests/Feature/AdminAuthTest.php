<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\SiteSetting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_login_with_username_and_password(): void
    {
        Admin::factory()->create([
            'username' => 'shivam',
            'email' => null,
            'password' => 'secret123',
        ]);

        $response = $this->postJson('/api/auth/login', [
            'email' => 'shivam',
            'password' => 'secret123',
        ]);

        $response->assertOk()
            ->assertJsonStructure([
                'token',
                'user' => ['id', 'name', 'username', 'email'],
            ])
            ->assertJsonPath('user.username', 'shivam');

        $this->assertNotEmpty($response->json('token'));
    }

    public function test_admin_can_login_with_email_case_insensitively(): void
    {
        Admin::factory()->create([
            'username' => 'owner',
            'email' => 'owner@example.com',
            'password' => 'secret123',
        ]);

        $this->postJson('/api/auth/login', [
            'email' => 'OWNER@example.com',
            'password' => 'secret123',
        ])->assertOk();
    }

    public function test_login_fails_with_an_incorrect_password(): void
    {
        Admin::factory()->create([
            'username' => 'shivam',
            'password' => 'secret123',
        ]);

        $this->postJson('/api/auth/login', [
            'email' => 'shivam',
            'password' => 'wrong-password',
        ])->assertUnauthorized();
    }

    public function test_admin_token_allows_content_writes(): void
    {
        Admin::factory()->create([
            'username' => 'shivam',
            'password' => 'secret123',
        ]);

        SiteSetting::factory()->create(['business_name' => 'Old']);

        $token = $this->postJson('/api/auth/login', [
            'email' => 'shivam',
            'password' => 'secret123',
        ])->json('token');

        $this->withHeader('X-Admin-Token', $token)
            ->putJson('/api/content/site', ['businessName' => 'New'])
            ->assertOk()
            ->assertJsonPath('businessName', 'New');
    }

    public function test_content_writes_are_rejected_without_a_token(): void
    {
        $this->putJson('/api/content/site', ['businessName' => 'New'])
            ->assertUnauthorized();
    }

    public function test_a_token_stops_working_after_the_admin_is_deleted(): void
    {
        $admin = Admin::factory()->create([
            'username' => 'shivam',
            'password' => 'secret123',
        ]);

        $token = $this->postJson('/api/auth/login', [
            'email' => 'shivam',
            'password' => 'secret123',
        ])->json('token');

        $admin->delete();

        $this->withHeader('X-Admin-Token', $token)
            ->putJson('/api/content/site', ['businessName' => 'New'])
            ->assertUnauthorized();
    }

    public function test_admin_create_command_stores_a_hashed_password(): void
    {
        $this->artisan('admin:create', [
            'identifier' => 'new-owner',
            '--name' => 'New Owner',
            '--password' => 'secret123',
        ])->assertSuccessful();

        $this->assertDatabaseHas('admins', [
            'username' => 'new-owner',
            'name' => 'New Owner',
        ]);

        $this->postJson('/api/auth/login', [
            'email' => 'new-owner',
            'password' => 'secret123',
        ])->assertOk();
    }
}
