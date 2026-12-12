<?php

namespace Database\Factories;

use App\Models\Collection;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Collection>
 */
class CollectionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->unique()->words(2, true),
            'category' => 'Gold Jewellery',
            'image' => fake()->imageUrl(),
            'alt' => fake()->sentence(),
            'description' => fake()->sentence(),
            'span' => 'lg:col-span-4',
            'height' => 'h-[340px] lg:h-[400px]',
            'sort_order' => fake()->numberBetween(0, 100),
        ];
    }
}
