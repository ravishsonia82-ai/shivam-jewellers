<?php

namespace Database\Factories;

use App\Models\FeatureImage;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<FeatureImage>
 */
class FeatureImageFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->word(),
            'url' => fake()->imageUrl(),
        ];
    }
}
