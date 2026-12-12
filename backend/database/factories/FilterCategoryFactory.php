<?php

namespace Database\Factories;

use App\Models\FilterCategory;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<FilterCategory>
 */
class FilterCategoryFactory extends Factory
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
            'sort_order' => fake()->numberBetween(0, 100),
        ];
    }
}
