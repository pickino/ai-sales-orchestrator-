<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::inertia('models', 'models')->name('models');
    Route::inertia('fastapi-test', 'fastapi-test')->name('fastapiTest');

    Route::prefix('leads')->group(function () {
        Route::get('/', [\App\Http\Controllers\LeadController::class, 'index'])->name('leads.index');
        Route::get('/add', [\App\Http\Controllers\LeadController::class, 'add'])->name('leads.add');
        Route::get('/lists', [\App\Http\Controllers\LeadController::class, 'lists'])->name('leads.lists');
        
        Route::post('/source', [\App\Http\Controllers\LeadController::class, 'sourceLeads'])->name('leads.source');
        Route::post('/store-list', [\App\Http\Controllers\LeadController::class, 'storeList'])->name('leads.storeList');
        Route::post('/{lead}/generate', [\App\Http\Controllers\LeadController::class, 'generateSingle'])->name('leads.generateSingle');
        Route::post('/{lead}/fill-form', [\App\Http\Controllers\LeadController::class, 'fillForm'])->name('leads.fillForm');
        
        Route::post('/bulk-update-category', [\App\Http\Controllers\LeadController::class, 'bulkUpdateCategory'])->name('leads.bulkUpdateCategory');
        Route::post('/destroy-category', [\App\Http\Controllers\LeadController::class, 'destroyCategory'])->name('leads.destroyCategory');
    });

    Route::prefix('templates')->group(function () {
        Route::get('/', [\App\Http\Controllers\TemplateController::class, 'index'])->name('templates.index');
        Route::post('/', [\App\Http\Controllers\TemplateController::class, 'store'])->name('templates.store');
        Route::patch('/{template}', [\App\Http\Controllers\TemplateController::class, 'update'])->name('templates.update');
        Route::delete('/{template}', [\App\Http\Controllers\TemplateController::class, 'destroy'])->name('templates.destroy');
    });
});

require __DIR__.'/settings.php';
