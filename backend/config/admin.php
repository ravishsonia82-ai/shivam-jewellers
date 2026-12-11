<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Admin Panel Credentials
    |--------------------------------------------------------------------------
    |
    | The storefront admin panel (/admin) signs in with these credentials. The
    | backend verifies them and issues a signed token which the panel sends as
    | the `X-Admin-Token` header on every content write request.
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
