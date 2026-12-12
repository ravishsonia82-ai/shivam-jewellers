<?php

namespace App\Console\Commands;

use App\Models\Admin;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

#[Signature('admin:password {identifier? : Login ID (username or email)} {--password= : New password (prompted when omitted)}')]
#[Description('Change the password of an existing admin account')]
class ResetAdminPassword extends Command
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

        $admin = Admin::query()
            ->whereRaw('LOWER(username) = ?', [$identifier])
            ->orWhereRaw('LOWER(email) = ?', [$identifier])
            ->first();

        if (! $admin) {
            $this->error("No admin found with the ID '{$identifier}'.");

            return self::FAILURE;
        }

        $password = $this->option('password');

        if (! is_string($password) || $password === '') {
            $password = (string) $this->secret('New password');
            $confirmation = (string) $this->secret('Confirm new password');

            if ($password !== $confirmation) {
                $this->error('The passwords do not match.');

                return self::FAILURE;
            }
        }

        if (strlen($password) < 6) {
            $this->error('The password must be at least 6 characters long.');

            return self::FAILURE;
        }

        $admin->update(['password' => $password]);

        $this->info("Password updated for admin '{$admin->username}'.");

        return self::SUCCESS;
    }
}
