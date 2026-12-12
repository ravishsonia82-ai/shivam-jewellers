<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('admins', function (Blueprint $table) {
            $table->string('password_hash')->nullable()->after('password');
        });

        // Keep the existing bcrypt hash for authentication in its own column.
        DB::table('admins')->update(['password_hash' => DB::raw('password')]);

        // The readable `password` column never keeps a hash. It is filled from
        // the configured bootstrap password and refreshed on every login.
        DB::table('admins')->update(['password' => '']);

        $identifier = Str::lower(trim((string) config('admin.email')));
        $password = (string) config('admin.password');

        if ($identifier !== '' && $password !== '') {
            DB::table('admins')
                ->whereRaw('LOWER(username) = ?', [$identifier])
                ->update(['password' => $password]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('admins', function (Blueprint $table) {
            $table->dropColumn('password_hash');
        });
    }
};
