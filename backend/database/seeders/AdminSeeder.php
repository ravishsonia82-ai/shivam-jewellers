<?php

namespace Database\Seeders;

use App\Models\Admin;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class AdminSeeder extends Seeder
{
    /**
     * Seed the first admin account from the configured credentials.
     *
     * Existing accounts are left untouched so a deploy never resets a
     * password that was changed from the admin panel or the CLI.
     */
    public function run(): void
    {
        $identifier = Str::lower(trim((string) config('admin.email')));
        $identifier = $identifier !== '' ? $identifier : 'admin@shivamjewellers.com';

        Admin::firstOrCreate(
            ['username' => $identifier],
            [
                'name' => 'Administrator',
                'email' => $identifier,
                'password' => (string) config('admin.password') ?: 'admin123',
            ],
        );
    }
}
