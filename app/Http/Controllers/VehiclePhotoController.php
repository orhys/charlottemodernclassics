<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use App\Models\VehiclePhoto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\ImageManager;

class VehiclePhotoController extends Controller
{
    public function store(Request $request, Vehicle $vehicle)
    {
        $this->authorizeVehicle($vehicle);

        $data = $request->validate([
            'photos'   => ['required', 'array'],
            'photos.*' => ['image', 'max:5120'], // 5MB each (Laravel KB)
        ]);

        $existingMaxSort = (int) $vehicle->photos()->max('sort_order');

        $manager = new ImageManager(new Driver());

        foreach ($data['photos'] as $index => $file) {
            $baseDir = "garage/vehicles/{$vehicle->id}";
            $ext = strtolower($file->getClientOriginalExtension() ?: 'jpg');

            // Read once
            $image = $manager->read($file->getPathname());

            // FULL: constrain longest edge to 2000px (keeps quality, reduces size)
            $full = clone $image;
            $full->scaleDown(width: 2000, height: 2000);
            $fullBytes = (string) $full->toJpeg(85); // consistent output

            $fullName = uniqid('full_', true) . ".jpg";
            $fullPath = "{$baseDir}/full/{$fullName}";

            Storage::disk('s3')->put($fullPath, $fullBytes, [
                'visibility' => 'public',
                'ContentType' => 'image/jpeg',
                'CacheControl' => 'public, max-age=31536000',
            ]);

            $fullUrl = Storage::disk('s3')->url($fullPath);

            // THUMB: crop to a nice grid aspect (4:3) then resize (e.g. 600x450)
            $thumb = clone $image;
            $thumb->cover(600, 450); // center-crop
            $thumbBytes = (string) $thumb->toJpeg(80);

            $thumbName = uniqid('thumb_', true) . ".jpg";
            $thumbPath = "{$baseDir}/thumb/{$thumbName}";

            Storage::disk('s3')->put($thumbPath, $thumbBytes, [
                'visibility' => 'public',
                'ContentType' => 'image/jpeg',
                'CacheControl' => 'public, max-age=31536000',
            ]);

            $thumbUrl = Storage::disk('s3')->url($thumbPath);

            $photo = $vehicle->photos()->create([
                'path'       => $fullPath,
                'image_url'  => $fullUrl,     // full-size
                'thumb_path' => $thumbPath,
                'thumb_url'  => $thumbUrl,    // thumbnail
                'sort_order' => $existingMaxSort + 1 + $index,
            ]);

            // If this is the first ever photo, set as primary
            if (! $vehicle->primary_photo_url) {
                $vehicle->photos()->update(['is_primary' => false]);
                $photo->update(['is_primary' => true]);

                // Use full for hero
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
