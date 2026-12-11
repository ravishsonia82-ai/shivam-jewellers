<?php

namespace Database\Seeders;

use App\Models\Content;
use Illuminate\Database\Seeder;

class ContentSeeder extends Seeder
{
    /**
     * Seed each content section from database/seed-data/content.json.
     */
    public function run(): void
    {
        $path = database_path('seed-data/content.json');

        if (! file_exists($path)) {
            $this->command?->error("Seed file not found: {$path}");

            return;
        }

        $data = json_decode((string) file_get_contents($path), true);

        foreach ($data as $section => $value) {
            Content::updateOrCreate(
                ['section' => $section],
                ['data' => $value]
            );
        }
    }
}
