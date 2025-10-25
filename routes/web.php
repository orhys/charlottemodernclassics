<?php

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\NewsletterSignup;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::post('/', function (Request $request) {
    $validated = $request->validate([
        'email' => 'required|email',
    ]);

    NewsletterSignup::create(['email' => $validated['email']]);

    return back()->with('success', 'Thanks for joining the mailing list!');
});

require __DIR__.'/settings.php';
