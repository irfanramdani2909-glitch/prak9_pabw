<?php

use Illuminate\Support\Facades\Route;
use Modules\UserManagement\Http\Controllers\UserManagementController;

Route::middleware(['auth', 'role:admin'])->group(function () {
    Route::get('/usermanagements', [UserManagementController::class, 'index'])->name('usermanagement.index');
    Route::post('/usermanagements', [UserManagementController::class, 'store'])->name('usermanagement.store');
    Route::put('/usermanagements/{user}', [UserManagementController::class, 'update'])->name('usermanagement.update');
    Route::delete('/usermanagements/{user}', [UserManagementController::class, 'destroy'])->name('usermanagement.destroy');
});
