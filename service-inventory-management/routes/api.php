<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// ** import resources controllers
use App\Http\Controllers\InventoryController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// ** resources routes
Route::resource("inventory", InventoryController::class);