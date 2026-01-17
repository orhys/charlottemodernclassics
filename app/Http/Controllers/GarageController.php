<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GarageController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $vehicles = $user->vehicles()
            ->with(['photos' => fn ($q) => $q->orderBy('sort_order')])
            ->latest()
            ->get()
            ->map(function ($v) {
                $primary = $v->photos->firstWhere('is_primary', true) ?? $v->photos->first();

                return [
                    'id' => $v->id,
                    'year' => $v->year,
                    'make' => $v->make,
                    'model' => $v->model,
                    'nickname' => $v->nickname,
                    'status' => $v->status,
                    'primary_photo_url' => $v->primary_photo_url ?? optional($primary)->image_url,
                ];
            })
            ->values();

        return Inertia::render('garage/index', [
            'vehicles' => $vehicles,
        ]);
    }

    public function create(Request $request)
    {
        return Inertia::render('garage/create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'year' => ['nullable', 'string', 'max:4'],
            'make' => ['required', 'string', 'max:255'],
            'model' => ['required', 'string', 'max:255'],
            'trim' => ['nullable', 'string', 'max:255'],
            'nickname' => ['nullable', 'string', 'max:255'],
            'status' => ['required', 'string', 'in:owned,sold,researching,looking_to_buy'],
            'mileage' => ['nullable', 'integer', 'min:0'],
            'purchase_date' => ['nullable', 'date'],
            'primary_photo_url' => ['nullable', 'url', 'max:255'],
            'notes' => ['nullable', 'string'],
        ]);

        $vehicle = $request->user()->vehicles()->create($data);

        return redirect()
            ->route('garage.show', $vehicle)
            ->with('flash', ['message' => 'Vehicle added.']);
    }

    public function show(Request $request, Vehicle $vehicle)
    {
        // View permission:
        // - Owner can always view
        // - Others can view only if owner's garage is public
        $ownerId = $vehicle->user_id;
        $viewerId = $request->user()?->id;

        $ownerCanView = $viewerId && $viewerId === $ownerId;
        $publicCanView = (bool) optional($vehicle->user)->garage_is_public; // requires user relationship

        abort_unless($ownerCanView || $publicCanView, 404);

        $vehicle->load(['user', 'photos' => function ($q) {
            $q->orderBy('sort_order');
        }]);

        $primaryPhoto = $vehicle->photos->firstWhere('is_primary', true)
            ?? $vehicle->photos->first();

        $heroPhotoUrl = $vehicle->primary_photo_url
            ?? optional($primaryPhoto)->image_url;

        $canUpdate = $viewerId && $viewerId === $ownerId;

        return Inertia::render('garage/show', [
            'vehicle' => [
                'id' => $vehicle->id,
                'year' => $vehicle->year,
                'make' => $vehicle->make,
                'model' => $vehicle->model,
                'trim' => $vehicle->trim,
                'nickname' => $vehicle->nickname,
                'status' => $vehicle->status,
                'mileage' => $vehicle->mileage,
                'purchase_date' => optional($vehicle->purchase_date)->toDateString(),
                'primary_photo_url' => $vehicle->primary_photo_url,
                'notes' => $vehicle->notes,
                'hero_photo_url' => $heroPhotoUrl,
                'user_id' => $vehicle->user_id,
            ],
            'photos' => $vehicle->photos->map(fn ($photo) => [
                'id' => $photo->id,
                'image_url' => $photo->image_url,
                'thumb_url' => $photo->thumb_url,
                'caption' => $photo->caption,
                'sort_order' => $photo->sort_order,
                'is_primary' => (bool) $photo->is_primary,
            ])->values(),

            // ✅ permissions for frontend
            'can' => [
                'update' => (bool) $canUpdate,
            ],
        ]);
    }

    public function edit(Request $request, Vehicle $vehicle)
    {
        // Owner-only
        abort_unless($request->user()->id === $vehicle->user_id, 403);

        return Inertia::render('garage/edit', [
            'vehicle' => [
                'id' => $vehicle->id,
                'year' => $vehicle->year,
                'make' => $vehicle->make,
                'model' => $vehicle->model,
                'trim' => $vehicle->trim,
                'nickname' => $vehicle->nickname,
                'status' => $vehicle->status,
                'mileage' => $vehicle->mileage,
                'purchase_date' => optional($vehicle->purchase_date)->toDateString(),
                'notes' => $vehicle->notes,
            ],
        ]);
    }

    public function update(Request $request, Vehicle $vehicle)
    {
        abort_unless($request->user()->id === $vehicle->user_id, 403);

        $data = $request->validate([
            'year' => ['nullable', 'string', 'max:4'],
            'make' => ['required', 'string', 'max:255'],
            'model' => ['required', 'string', 'max:255'],
            'trim' => ['nullable', 'string', 'max:255'],
            'nickname' => ['nullable', 'string', 'max:255'],
            'status' => ['required', 'string', 'in:owned,sold,researching,looking_to_buy'],
            'mileage' => ['nullable', 'integer', 'min:0'],
            'purchase_date' => ['nullable', 'date'],
            'notes' => ['nullable', 'string'],
        ]);

        $vehicle->update($data);

        return redirect()
            ->route('garage.show', $vehicle)
            ->with('flash', ['message' => 'Vehicle updated.']);
    }

}
