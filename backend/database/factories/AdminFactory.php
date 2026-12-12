<?php

namespace Database\Factories;

use App\Models\Admin;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Admin>
 */
class AdminFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $username = Str::lower(fake()->unique()->userName());

        return [
            'name' => fake()->name(),
            'username' => $username,
            'email' => "{$username}@example.com",
            'password' => 'password',
        ];
    }
}
