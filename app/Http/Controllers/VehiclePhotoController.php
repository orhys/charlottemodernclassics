<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use App\Models\VehiclePhoto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class VehiclePhotoController extends Controller
{
    public function store(Request $request, Vehicle $vehicle)
    {
        $this->authorizeVehicle($vehicle);

        $data = $request->validate([
            'photos'   => ['required', 'array'],
            'photos.*' => ['image', 'max:12000'], // 12MB each
        ]);

        $existingMaxSort = (int) $vehicle->photos()->max('sort_order');

        foreach ($data['photos'] as $index => $file) {
            $path = $file->store("garage/vehicles/{$vehicle->id}", 's3');
            $url  = Storage::disk('s3')->url($path);

            $photo = $vehicle->photos()->create([
                'path'       => $path,
                'image_url'  => $url,
                'caption'    => null,
                'sort_order' => $existingMaxSort + 1 + $index,
            ]);

            // If this is the very first photo, make it primary by default
            if (!$vehicle->primary_photo_url) {
                $photo->is_primary = true;
                $photo->save();

                $vehicle->primary_photo_url = $photo->image_url;
                $vehicle->save();
            }
        }

        return back()->with('flash', ['message' => 'Photos uploaded.']);
    }

    public function setPrimary(Vehicle $vehicle, VehiclePhoto $photo)
    {
        $this->authorizeVehicle($vehicle);
        $this->ensurePhotoBelongsToVehicle($vehicle, $photo);

        // Clear previous primary
        $vehicle->photos()->update(['is_primary' => false]);

        // Set new primary
        $photo->is_primary = true;
        $photo->save();

        $vehicle->primary_photo_url = $photo->image_url;
        $vehicle->save();

        return back()->with('flash', ['message' => 'Primary photo updated.']);
    }

    public function destroy(Vehicle $vehicle, VehiclePhoto $photo)
    {
        $this->authorizeVehicle($vehicle);
        $this->ensurePhotoBelongsToVehicle($vehicle, $photo);

        // If this was the primary, clear from vehicle
        if ($photo->is_primary) {
            $vehicle->primary_photo_url = null;
            $vehicle->save();
        }

        // Delete from S3
        if ($photo->path) {
            Storage::disk('s3')->delete($photo->path);
        }

        $photo->delete();

        return back()->with('flash', ['message' => 'Photo removed.']);
    }

    protected function authorizeVehicle(Vehicle $vehicle): void
    {
        abort_unless(auth()->id() === $vehicle->user_id, 403);
    }

    protected function ensurePhotoBelongsToVehicle(Vehicle $vehicle, VehiclePhoto $photo): void
    {
        abort_unless($photo->vehicle_id === $vehicle->id, 404);
    }
}
