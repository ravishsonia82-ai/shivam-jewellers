<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $row = DB::table('contents')->where('section', 'site')->first();

        if (! $row) {
            return;
        }

        $data = json_decode((string) $row->data, true);

        if (! is_array($data)) {
            return;
        }

        unset($data['heroTitle'], $data['heroAccent'], $data['heroSubtitle']);

        DB::table('contents')->where('id', $row->id)->update([
            'data' => json_encode($data),
            'updated_at' => now(),
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // The hero banner text fields were intentionally removed.
    }
};
