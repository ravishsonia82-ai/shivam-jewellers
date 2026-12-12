<?php

namespace App\Http\Middleware;

use App\Services\AdminAuth;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckAdminPassword
{
    public function __construct(private AdminAuth $adminAuth) {}

    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $admin = $this->adminAuth->adminFromToken($request->header('X-Admin-Token'));

        if (! $admin) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $request->attributes->set('admin', $admin);

        return $next($request);
    }
}
