<?php

namespace Database\Factories;

use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Vehicle>
 */
class VehicleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    protected $model = Vehicle::class;

    public function definition(): array
    {
        $makeModel = $this->faker->randomElement([
            ['BMW', 'M3'],
            ['BMW', '328i'],
            ['Porsche', '911'],
            ['Mercedes-Benz', '190E'],
            ['Audi', 'S4'],
            ['Volkswagen', 'GTI'],
            ['Toyota', 'Supra'],
            ['Honda', 'S2000'],
            ['Mazda', 'Miata'],
        ]);

        $statuses = ['owned', 'sold', 'researching', 'looking_to_buy'];

        return [
            'user_id' => User::factory(),
            'year' => (string) $this->faker->numberBetween(1985, 2015),
            'make' => $makeModel[0],
            'model' => $makeModel[1],
            'trim' => $this->faker->optional(0.6)->randomElement(['Base', 'Sport', 'M', 'S', 'RS', 'Turbo']),
            'nickname' => $this->faker->optional(0.35)->firstName(),
            'status' => $this->faker->randomElement($statuses),
            'mileage' => $this->faker->optional(0.8)->numberBetween(12000, 210000),
            'purchase_date' => $this->faker->optional(0.5)->date(),
            'notes' => $this->faker->optional(0.4)->paragraph(),
            'primary_photo_url' => null,
        ];
    }

    public function owned(): self
    {
        return $this->state(fn () => ['status' => 'owned']);
    }

}
