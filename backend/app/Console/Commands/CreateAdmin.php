<?php

namespace App\Console\Commands;

use App\Models\Admin;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

#[Signature('admin:create {identifier? : Login ID (username or email)} {--name= : Display name} {--password= : Password (prompted when omitted)}')]
#[Description('Create a new admin account in the database')]
class CreateAdmin extends Command
{
    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $identifier = $this->argument('identifier') ?: $this->ask('Admin login ID (username or email)');

        if (! is_string($identifier) || trim($identifier) === '') {
            $this->error('A login ID is required.');

            return self::FAILURE;
        }

        $identifier = Str::lower(trim($identifier));

        $exists = Admin::query()
            ->whereRaw('LOWER(username) = ?', [$identifier])
            ->orWhereRaw('LOWER(email) = ?', [$identifier])
            ->exists();

        if ($exists) {
            $this->error("An admin with the ID '{$identifier}' already exists. Use admin:password to change its password.");

            return self::FAILURE;
        }

        $name = $this->option('name') ?: $this->ask('Display name', 'Administrator');

        $password = $this->option('password');

        if (! is_string($password) || $password === '') {
            $password = (string) $this->secret('Password');
            $confirmation = (string) $this->secret('Confirm password');

            if ($password !== $confirmation) {
                $this->error('The passwords do not match.');

                return self::FAILURE;
            }
        }

        if (strlen($password) < 6) {
            $this->error('The password must be at least 6 characters long.');

            return self::FAILURE;
        }

        $admin = Admin::create([
            'name' => $name,
            'username' => $identifier,
            'email' => Str::contains($identifier, '@') ? $identifier : null,
            'password' => $password,
        ]);

        $this->info("Admin '{$admin->username}' created successfully.");

        return self::SUCCESS;
    }
}
