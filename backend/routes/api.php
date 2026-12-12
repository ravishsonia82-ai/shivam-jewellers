<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\ContentController;
use App\Http\Middleware\CheckAdminPassword;
use Illuminate\Support\Facades\Route;

Route::get('/content', [ContentController::class, 'index']);

Route::post('/auth/login', [ContentController::class, 'login'])->middleware('throttle:10,1');

Route::middleware(CheckAdminPassword::class)->group(function () {
    Route::get('/auth/me', [AdminController::class, 'me']);

    Route::get('/admins', [AdminController::class, 'index']);
    Route::post('/admins', [AdminController::class, 'store']);
    Route::put('/admins/{admin}', [AdminController::class, 'update']);
    Route::delete('/admins/{admin}', [AdminController::class, 'destroy']);

    Route::put('/content/{section}', [ContentController::class, 'updateSection']);
    Route::post('/content/{section}', [ContentController::class, 'addItem']);
    Route::put('/content/{section}/{id}', [ContentController::class, 'updateItem']);
    Route::delete('/content/{section}/{id}', [ContentController::class, 'deleteItem']);
});
