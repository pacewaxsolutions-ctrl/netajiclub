<?php

use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\NewsController;
use App\Http\Controllers\Api\RegistrationController;
use Illuminate\Support\Facades\Route;

Route::get('/events', [EventController::class, 'index']);
Route::get('/events/{slug}', [EventController::class, 'show']);
Route::get('/events/{slug}/registrations', [RegistrationController::class, 'index']);
Route::post('/events/{slug}/register', [RegistrationController::class, 'store'])->middleware('throttle:10,1');

Route::get('/members', [\App\Http\Controllers\Api\MemberController::class, 'index']);
Route::post('/members',[\App\Http\Controllers\Api\MemberController::class, 'store'])->middleware('throttle:10,1');

Route::get('/news',[NewsController::class, 'index']);
Route::get('/news/{slug}', [NewsController::class, 'show']);

Route::post('/admin/login', [\App\Http\Controllers\Api\AdminController::class, 'login'])
    ->middleware('throttle:5,1');

Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::post('/logout', [\App\Http\Controllers\Api\AdminController::class, 'logout']);
    Route::get('/registrations', [\App\Http\Controllers\Api\AdminController::class, 'registrations']);
    Route::patch('/registrations/{registration}', [\App\Http\Controllers\Api\AdminController::class, 'updateStatus']);
    Route::delete('/registrations/{registration}', [\App\Http\Controllers\Api\AdminController::class, 'destroy']);
});

Route::post('/contact', [ContactController::class, 'store'])->middleware('throttle:10,1');
