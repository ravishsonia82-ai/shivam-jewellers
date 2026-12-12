<?php

namespace Database\Seeders;

use App\Models\Collection;
use App\Models\FeatureImage;
use App\Models\FilterCategory;
use App\Models\NavItem;
use App\Models\Product;
use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class ContentSeeder extends Seeder
{
    /**
     * Seed each storefront section from database/seed-data/content.json.
     */
    public function run(): void
    {
        $path = database_path('seed-data/content.json');

        if (! file_exists($path)) {
            $this->command?->error("Seed file not found: {$path}");

            return;
        }

        $data = json_decode((string) file_get_contents($path), true);

        if (! is_array($data)) {
            return;
        }

        $this->seedSite($data['site'] ?? []);
        $this->seedProducts($data['products'] ?? []);
        $this->seedCollections($data['collections'] ?? []);
        $this->seedNavItems($data['navItems'] ?? []);
        $this->seedFilterCategories($data['filterCategories'] ?? []);
        $this->seedFeatureImages($data['featureImages'] ?? []);
    }

    /**
     * @param  array<string, mixed>  $site
     */
    private function seedSite(array $site): void
    {
        SiteSetting::query()->delete();

        SiteSetting::query()->create([
            'business_name' => $site['businessName'] ?? null,
            'logo_url' => $site['logoUrl'] ?? null,
            'announcement' => $site['announcement'] ?? null,
            'city' => $site['city'] ?? null,
            'phone_display' => $site['phoneDisplay'] ?? null,
            'phone_href' => $site['phoneHref'] ?? null,
            'whatsapp_number' => $site['whatsappNumber'] ?? null,
            'email' => $site['email'] ?? null,
            'address_lines' => $site['addressLines'] ?? [],
            'hours' => $site['hours'] ?? [],
            'maps_embed_url' => $site['mapsEmbedUrl'] ?? null,
            'maps_directions_url' => $site['mapsDirectionsUrl'] ?? null,
            'instagram_url' => $site['instagramUrl'] ?? null,
            'facebook_url' => $site['facebookUrl'] ?? null,
        ]);
    }

    /**
     * @param  list<array<string, mixed>>  $products
     */
    private function seedProducts(array $products): void
    {
        Product::query()->delete();

        foreach ($products as $index => $product) {
            Product::query()->create([
                'name' => (string) ($product['name'] ?? ''),
                'category' => (string) ($product['category'] ?? ''),
                'image' => (string) ($product['image'] ?? ''),
                'alt' => $product['alt'] ?? null,
                'description' => $product['description'] ?? null,
                'all_products' => (bool) ($product['allProducts'] ?? true),
                'best_seller' => (bool) ($product['bestSeller'] ?? false),
                'trending' => (bool) ($product['trending'] ?? false),
                'sort_order' => $index,
            ]);
        }
    }

    /**
     * @param  list<array<string, mixed>>  $collections
     */
    private function seedCollections(array $collections): void
    {
        Collection::query()->delete();

        foreach ($collections as $index => $collection) {
            Collection::query()->create([
                'name' => (string) ($collection['name'] ?? ''),
                'category' => (string) ($collection['category'] ?? ''),
                'image' => (string) ($collection['image'] ?? ''),
                'alt' => $collection['alt'] ?? null,
                'description' => $collection['description'] ?? null,
                'span' => $collection['span'] ?? null,
                'height' => $collection['height'] ?? null,
                'sort_order' => $index,
            ]);
        }
    }

    /**
     * @param  list<array<string, mixed>>  $navItems
     */
    private function seedNavItems(array $navItems): void
    {
        NavItem::query()->delete();

        foreach ($navItems as $index => $item) {
            NavItem::query()->create([
                'label' => (string) ($item['label'] ?? ''),
                'target' => (string) ($item['target'] ?? ''),
                'kind' => (string) ($item['kind'] ?? 'section'),
                'sort_order' => $index,
            ]);
        }
    }

    /**
     * @param  list<string>  $categories
     */
    private function seedFilterCategories(array $categories): void
    {
        FilterCategory::query()->delete();

        foreach (array_values($categories) as $index => $name) {
            FilterCategory::query()->create([
                'name' => (string) $name,
                'sort_order' => $index,
            ]);
        }
    }

    /**
     * @param  array<string, string>  $images
     */
    private function seedFeatureImages(array $images): void
    {
        FeatureImage::query()->delete();

        foreach ($images as $name => $url) {
            FeatureImage::query()->create([
                'name' => (string) $name,
                'url' => (string) $url,
            ]);
        }
    }
}
