<?php

use Illuminate\Support\Facades\Route;

use Inertia\Inertia;
use App\Models\NewsletterSignup;
use App\Http\Controllers\NewsletterSignupController;
use App\Mail\WelcomeCmc;
use App\Http\Controllers\NewsletterUnsubscribeController;
use App\Http\Controllers\GarageController;
use App\Http\Controllers\VehiclePhotoController;
use App\Http\Controllers\PublicGarageController;

Route::get('/', fn () => Inertia::render('welcome'))->name('home');

// per-IP throttle; you can tune "5,1" => 5 req/min
Route::post('/', [NewsletterSignupController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('newsletter.store');

Route::get('/thanks', fn() => Inertia::render('thanks'))->name('thanks');

// Email preview for local development only: it renders a real subscriber's
// unsubscribe link, so it must never be reachable in production.
if (app()->environment('local')) {
    Route::get('/email/campaign/cmc-welcome', function () {
        // grab the most recent signup, or fake one if none exist
        $signup = NewsletterSignup::latest()->first()
            ?? new NewsletterSignup(['email' => 'test@example.com']);

        return new WelcomeCmc($signup);
    });
}

Route::get('/unsubscribe/{token}', NewsletterUnsubscribeController::class)
    ->name('newsletter.unsubscribe');

Route::get('/garage', function () {
    return redirect()->route('garage.index'); // /my-garage
})->middleware(['auth', 'verified'])->name('garage.redirect');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/my-garage', [GarageController::class, 'index'])->name('garage.index');
    Route::get('/garage/vehicles/create', [GarageController::class, 'create'])->name('garage.create');
    Route::post('/garage/vehicles', [GarageController::class, 'store'])->name('garage.store');

    Route::get('/garage/vehicles/{vehicle}', [GarageController::class, 'show'])->name('garage.show');
    Route::get('/garage/vehicles/{vehicle}/edit', [GarageController::class, 'edit'])->name('garage.edit');
    Route::put('/garage/vehicles/{vehicle}', [GarageController::class, 'update'])->name('garage.update');
//    Route::delete('/garage/vehicles/{vehicle}', [GarageController::class, 'destroy'])->name('garage.destroy');

    Route::post('/garage/vehicles/{vehicle}/photos', [VehiclePhotoController::class, 'store'])->name('garage.photos.store');
    Route::post('/garage/vehicles/{vehicle}/photos/{photo}/primary', [VehiclePhotoController::class, 'setPrimary'])->name('garage.photos.primary');
    Route::delete('/garage/vehicles/{vehicle}/photos/{photo}', [VehiclePhotoController::class, 'destroy'])->name('garage.photos.destroy');
});

Route::get('/garage/{user:garage_slug}/vehicles/{vehicle}', [PublicGarageController::class, 'show'])
    ->name('public.garage.show');

Route::get('/garage/{user:garage_slug}', [PublicGarageController::class, 'index'])
    ->name('public.garage.index');

require __DIR__.'/settings.php';
