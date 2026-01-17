<?php

namespace Database\Factories;

use App\Models\Vehicle;
use App\Models\VehiclePhoto;
use Illuminate\Database\Eloquent\Factories\Factory;

class VehiclePhotoFactory extends Factory
{
    protected $model = VehiclePhoto::class;

    public function definition(): array
    {
        // Picsum URLs are simple placeholders; replace later with S3 paths if you want.
        $seed = $this->faker->uuid;

        return [
            'vehicle_id' => Vehicle::factory(),
            'path' => null,
            'image_url' => "https://picsum.photos/seed/{$seed}/1800/1200",
            'thumb_path' => null,
            'thumb_url' => "https://picsum.photos/seed/{$seed}/600/450",
            'caption' => $this->faker->optional(0.3)->sentence(4),
            'sort_order' => $this->faker->numberBetween(1, 50),
            'is_primary' => false,
        ];
    }
}
