<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Admin\SparepartController; // Tambahkan ini
use App\Http\Controllers\Admin\MechanicController;  // Tambahkan ini
use App\Http\Controllers\Admin\ServiceController;   // Tambahkan ini
use App\Http\Controllers\Admin\ReportController;    // Tambahkan ini
use App\Http\Controllers\VehicleController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'services' => \App\Models\Service::where('is_active', true)->get(),
    ]);
});

// --- CUSTOMER ROUTES ---
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [BookingController::class, 'dashboard'])->name('dashboard');
    Route::get('/booking/create', [BookingController::class, 'create'])->name('booking.create');
    Route::post('/booking', [BookingController::class, 'store'])->name('booking.store');
    Route::get('/booking/{booking}/confirmation', [BookingController::class, 'confirmation'])->name('booking.confirmation');
    
    Route::post('/vehicles', [VehicleController::class, 'store'])->name('vehicles.store');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// --- ADMIN ROUTES (FULL OPERATIONAL) ---
Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard Utama
    Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
    
    // Booking Management
    Route::get('/bookings', [AdminController::class, 'bookings'])->name('bookings.index');
    Route::patch('/bookings/{booking}/status', [AdminController::class, 'updateStatus'])->name('bookings.status');

    // Spareparts Stock
    Route::get('/spareparts', [SparepartController::class, 'index'])->name('spareparts.index');
    Route::post('/spareparts', [SparepartController::class, 'store'])->name('spareparts.store');
    Route::patch('/spareparts/{sparepart}', [SparepartController::class, 'update'])->name('spareparts.update');
    // TAMBAHKAN BARIS INI:
    Route::delete('/spareparts/{sparepart}', [SparepartController::class, 'destroy'])->name('spareparts.destroy');

    // Mechanic Management
    Route::get('/mechanics', [MechanicController::class, 'index'])->name('mechanics.index');
    Route::post('/mechanics', [MechanicController::class, 'store'])->name('mechanics.store');

    // Services Price List
    Route::get('/services', [ServiceController::class, 'index'])->name('services.index');
    Route::patch('/services/{service}', [ServiceController::class, 'update'])->name('services.update');

    // Financial Reports
    Route::get('/reports', [ReportController::class, 'index'])->name('reports.index');
});

require __DIR__.'/auth.php';