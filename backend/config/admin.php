<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Admin Panel Bootstrap Credentials
    |--------------------------------------------------------------------------
    |
    | These values are only used to create the first admin account in the
    | `admins` table. After that, admins sign in with the IDs stored in the
    | database and can be managed from the "Admin Accounts" tab or with
    | `php artisan admin:create` and `php artisan admin:password`.
    |
    | Set ADMIN_EMAIL and ADMIN_PASSWORD in the server's .env file.
    |
    */

    'email' => env('ADMIN_EMAIL', 'admin@shivamjewellers.com'),

    'password' => env('ADMIN_PASSWORD') ?: 'admin123',

    /*
    |--------------------------------------------------------------------------
    | Token Lifetime
    |--------------------------------------------------------------------------
    |
    | How many hours a login token stays valid before the panel must sign in
    | again.
    |
    */

    'token_ttl_hours' => (int) env('ADMIN_TOKEN_TTL_HOURS', 12),

];
