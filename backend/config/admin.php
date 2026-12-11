<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Admin Panel Password
    |--------------------------------------------------------------------------
    |
    | The storefront admin panel (/admin) sends this value as the
    | `X-Admin-Password` header. It is verified by the CheckAdminPassword
    | middleware before any content write request is accepted.
    |
    | The build-time frontend value (VITE_ADMIN_PASSWORD) must match this.
    |
    */

    'password' => env('ADMIN_PASSWORD') ?: 'admin123',

];
