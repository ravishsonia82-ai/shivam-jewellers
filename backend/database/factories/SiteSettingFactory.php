<?php

namespace Database\Factories;

use App\Models\SiteSetting;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<SiteSetting>
 */
class SiteSettingFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'business_name' => fake()->company(),
            'logo_url' => fake()->imageUrl(),
            'announcement' => fake()->sentence(),
            'city' => fake()->city(),
            'phone_display' => fake()->phoneNumber(),
            'phone_href' => fake()->phoneNumber(),
            'whatsapp_number' => fake()->numerify('91##########'),
            'email' => fake()->safeEmail(),
            'address_lines' => [fake()->streetAddress()],
            'hours' => [
                ['days' => 'Monday – Saturday', 'time' => '10:00 AM – 8:30 PM'],
            ],
            'maps_embed_url' => 'https://www.google.com/maps?q=Jind&output=embed',
            'maps_directions_url' => 'https://www.google.com/maps/dir/?api=1&destination=Jind',
            'instagram_url' => '#',
            'facebook_url' => '#',
        ];
    }
}
