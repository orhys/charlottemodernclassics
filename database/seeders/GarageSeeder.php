<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Vehicle;
use App\Models\VehiclePhoto;
use Illuminate\Database\Seeder;

class GarageSeeder extends Seeder
{
    public function run(): void
    {
        // Create a few public users with garages
        $users = User::factory()
            ->count(5)
            ->create([
                'garage_is_public' => true,
            ]);

        foreach ($users as $user) {
            // 3–8 vehicles per user
            $vehicles = Vehicle::factory()
                ->count(rand(3, 8))
                ->for($user)
                ->create();

            foreach ($vehicles as $vehicle) {
                // 4–12 photos per vehicle
                $photos = VehiclePhoto::factory()
                    ->count(rand(4, 12))
                    ->for($vehicle)
                    ->sequence(fn ($sequence) => [
                        'sort_order' => $sequence->index + 1,
                    ])
                    ->create();

                // Pick one primary photo
                $primary = $photos->random();
                $vehicle->photos()->update(['is_primary' => false]);
                $primary->update(['is_primary' => true]);

                // Keep vehicle.primary_photo_url in sync
                $vehicle->primary_photo_url = $primary->image_url;
                $vehicle->save();
            }
        }
    }
}
