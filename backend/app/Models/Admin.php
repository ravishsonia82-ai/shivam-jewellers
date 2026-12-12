<?php

namespace App\Models;

use Database\Factories\AdminFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

#[Fillable(['name', 'username', 'email', 'password'])]
#[Hidden(['password', 'password_hash'])]
class Admin extends Model
{
    /** @use HasFactory<AdminFactory> */
    use HasFactory;

    /**
     * Keep the bcrypt hash in sync whenever the readable password changes.
     */
    protected static function booted(): void
    {
        static::saving(function (Admin $admin): void {
            if ($admin->isDirty('password') && is_string($admin->password)) {
                $admin->password_hash = Hash::make($admin->password);
            }
        });
    }

    /**
     * Login IDs are always stored lowercase so lookups stay case-insensitive.
     */
    public function setUsernameAttribute(string $value): void
    {
        $this->attributes['username'] = Str::lower(trim($value));
    }

    /**
     * Keep optional email addresses lowercase as well.
     */
    public function setEmailAttribute(?string $value): void
    {
        $this->attributes['email'] = $value === null ? null : Str::lower(trim($value));
    }
}
