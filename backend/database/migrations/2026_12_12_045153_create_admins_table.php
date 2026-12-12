<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('admins', function (Blueprint $table) {
            $table->id();
            $table->string('name')->nullable();
            $table->string('username')->unique();
            $table->string('email')->nullable()->unique();
            $table->string('password');
            $table->timestamps();
        });

        // Keep the existing admin able to sign in after the switch from
        // config-based credentials to database-backed accounts.
        $identifier = Str::lower(trim((string) config('admin.email')));
        $identifier = $identifier !== '' ? $identifier : 'admin@shivamjewellers.com';

        DB::table('admins')->insert([
            'name' => 'Administrator',
            'username' => $identifier,
            'email' => $identifier,
            'password' => Hash::make((string) config('admin.password') ?: 'admin123'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admins');
    }
};
