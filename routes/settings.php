<?php

use App\Http\Controllers\Settings\ProfileController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->group(function () {

    Route::post('settings/profile/namepreview', [ProfileController::class, 'getSameNameCounter'])->name('profile.getSameNameCounter');
    Route::post('settings/profile/name', [ProfileController::class, 'editName'])->name('profile.editName');
    Route::post('settings/profile/avatar', [ProfileController::class, 'editAvatar'])->name('profile.editAvatar');

});
