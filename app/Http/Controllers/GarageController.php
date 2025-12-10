<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GarageController extends Controller
{
    public function index(Request $request)
    {
        $vehicles = $request->user()
            ->vehicles()
            ->with('photos')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('garage/index', [
            'vehicles' => $vehicles,
        ]);
    }

    public function create()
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
            'primary_photo_url' => ['nullable', 'url'],
            'notes' => ['nullable', 'string'],
        ]);

        $request->user()->vehicles()->create($data);

        return redirect()->route('garage.index')
            ->with('flash', ['message' => 'Vehicle added to your garage.']);
    }

    public function show(Vehicle $vehicle)
    {
        $this->authorizeVehicle($vehicle);

        $vehicle->load(['photos' => function ($q) {
            $q->orderBy('sort_order');
        }]);

        $primaryPhoto = $vehicle->photos->firstWhere('is_primary', true)
            ?? $vehicle->photos->first();

        $heroPhotoUrl = $vehicle->primary_photo_url
            ?? optional($primaryPhoto)->image_url;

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
            ],
            'photos' => $vehicle->photos->map(function ($photo) {
                return [
                    'id' => $photo->id,
                    'image_url' => $photo->image_url,
                    'caption' => $photo->caption,
                    'sort_order' => $photo->sort_order,
                    'is_primary' => (bool) $photo->is_primary,
                ];
            }),
            // 'valuations' => [] // later, when you wire valuations
        ]);
    }

    public function edit(Vehicle $vehicle)
    {
        $this->authorizeVehicle($vehicle);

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
                'primary_photo_url' => $vehicle->primary_photo_url,
                'notes' => $vehicle->notes,
            ],
        ]);
    }

    public function update(Request $request, Vehicle $vehicle)
    {
        $this->authorizeVehicle($vehicle);

        $data = $request->validate([
            'year' => ['nullable', 'string', 'max:4'],
            'make' => ['required', 'string', 'max:255'],
            'model' => ['required', 'string', 'max:255'],
            'trim' => ['nullable', 'string', 'max:255'],
            'nickname' => ['nullable', 'string', 'max:255'],
            'status' => ['required', 'string', 'in:owned,sold,researching,looking_to_buy'],
            'mileage' => ['nullable', 'integer', 'min:0'],
            'purchase_date' => ['nullable', 'date'],
            'primary_photo_url' => ['nullable', 'url'],
            'notes' => ['nullable', 'string'],
        ]);

        $vehicle->update($data);

        return redirect()->route('garage.show', $vehicle)
            ->with('flash', ['message' => 'Vehicle updated.']);
    }

    public function destroy(Vehicle $vehicle)
    {
        $this->authorizeVehicle($vehicle);

        $vehicle->delete();

        return redirect()->route('garage.index')
            ->with('flash', ['message' => 'Vehicle removed from your garage.']);
    }

    protected function authorizeVehicle(Vehicle $vehicle): void
    {
        abort_unless(auth()->id() === $vehicle->user_id, 403);
    }
}
