<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category');
            $table->text('image');
            $table->string('alt')->nullable();
            $table->text('description')->nullable();
            $table->boolean('all_products')->default(true);
            $table->boolean('best_seller')->default(false);
            $table->boolean('trending')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('collections', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('category');
            $table->text('image');
            $table->string('alt')->nullable();
            $table->text('description')->nullable();
            $table->string('span')->nullable();
            $table->string('height')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('nav_items', function (Blueprint $table) {
            $table->id();
            $table->string('label');
            $table->string('target');
            $table->string('kind');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('filter_categories', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });

        Schema::create('feature_images', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->text('url');
            $table->timestamps();
        });

        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->string('business_name')->nullable();
            $table->text('logo_url')->nullable();
            $table->text('announcement')->nullable();
            $table->string('city')->nullable();
            $table->string('phone_display')->nullable();
            $table->string('phone_href')->nullable();
            $table->string('whatsapp_number')->nullable();
            $table->string('email')->nullable();
            $table->json('address_lines')->nullable();
            $table->json('hours')->nullable();
            $table->text('maps_embed_url')->nullable();
            $table->text('maps_directions_url')->nullable();
            $table->string('instagram_url')->nullable();
            $table->string('facebook_url')->nullable();
            $table->timestamps();
        });

        $this->migrateLegacyContent();

        Schema::dropIfExists('contents');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('site_settings');
        Schema::dropIfExists('feature_images');
        Schema::dropIfExists('filter_categories');
        Schema::dropIfExists('nav_items');
        Schema::dropIfExists('collections');
        Schema::dropIfExists('products');

        // Restore the previous single-table store so older migrations can roll back.
        Schema::create('contents', function (Blueprint $table) {
            $table->id();
            $table->string('section')->unique();
            $table->json('data');
            $table->timestamps();
        });
    }

    /**
     * Copy the rows from the legacy `contents` table into the new tables.
     */
    private function migrateLegacyContent(): void
    {
        if (! Schema::hasTable('contents')) {
            return;
        }

        $sections = DB::table('contents')->get()->mapWithKeys(function (object $row): array {
            $data = is_string($row->data) ? json_decode($row->data, true) : $row->data;

            return [$row->section => is_array($data) ? $data : []];
        });

        $now = now();

        $site = $sections->get('site');

        if (is_array($site) && $site !== []) {
            DB::table('site_settings')->insert([
                'business_name' => $site['businessName'] ?? null,
                'logo_url' => $site['logoUrl'] ?? null,
                'announcement' => $site['announcement'] ?? null,
                'city' => $site['city'] ?? null,
                'phone_display' => $site['phoneDisplay'] ?? null,
                'phone_href' => $site['phoneHref'] ?? null,
                'whatsapp_number' => $site['whatsappNumber'] ?? null,
                'email' => $site['email'] ?? null,
                'address_lines' => json_encode($site['addressLines'] ?? []),
                'hours' => json_encode($site['hours'] ?? []),
                'maps_embed_url' => $site['mapsEmbedUrl'] ?? null,
                'maps_directions_url' => $site['mapsDirectionsUrl'] ?? null,
                'instagram_url' => $site['instagramUrl'] ?? null,
                'facebook_url' => $site['facebookUrl'] ?? null,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        foreach ((array) $sections->get('products', []) as $index => $product) {
            if (! is_array($product) || empty($product['name'])) {
                continue;
            }

            DB::table('products')->insert([
                'name' => $product['name'],
                'category' => $product['category'] ?? '',
                'image' => $product['image'] ?? '',
                'alt' => $product['alt'] ?? null,
                'description' => $product['description'] ?? null,
                'all_products' => (bool) ($product['allProducts'] ?? true),
                'best_seller' => (bool) ($product['bestSeller'] ?? false),
                'trending' => (bool) ($product['trending'] ?? false),
                'sort_order' => $index,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        foreach ((array) $sections->get('collections', []) as $index => $collection) {
            if (! is_array($collection) || empty($collection['name'])) {
                continue;
            }

            DB::table('collections')->insert([
                'name' => $collection['name'],
                'category' => $collection['category'] ?? '',
                'image' => $collection['image'] ?? '',
                'alt' => $collection['alt'] ?? null,
                'description' => $collection['description'] ?? null,
                'span' => $collection['span'] ?? null,
                'height' => $collection['height'] ?? null,
                'sort_order' => $index,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        foreach ((array) $sections->get('navItems', []) as $index => $item) {
            if (! is_array($item) || empty($item['label'])) {
                continue;
            }

            DB::table('nav_items')->insert([
                'label' => $item['label'],
                'target' => $item['target'] ?? '',
                'kind' => $item['kind'] ?? 'section',
                'sort_order' => $index,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        foreach ((array) $sections->get('filterCategories', []) as $index => $name) {
            if (! is_string($name) || trim($name) === '') {
                continue;
            }

            DB::table('filter_categories')->insert([
                'name' => trim($name),
                'sort_order' => $index,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        $featureImages = $sections->get('featureImages');

        if (is_array($featureImages)) {
            foreach ($featureImages as $name => $url) {
                if (! is_string($name) || ! is_string($url)) {
                    continue;
                }

                DB::table('feature_images')->insert([
                    'name' => $name,
                    'url' => $url,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        }
    }
};
