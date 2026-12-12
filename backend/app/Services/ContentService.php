<?php

namespace App\Services;

use App\Models\Collection;
use App\Models\FeatureImage;
use App\Models\FilterCategory;
use App\Models\NavItem;
use App\Models\Product;
use App\Models\SiteSetting;

/**
 * Reads and writes the storefront content that is now split across dedicated
 * tables (products, collections, navigation, site settings and images).
 *
 * The public API still exposes the old camelCase shape so the frontend did not
 * need to change when the single `contents` table was normalised.
 */
class ContentService
{
    /**
     * Sections that can be replaced as a whole.
     *
     * @var list<string>
     */
    private const UPDATEABLE_SECTIONS = ['site', 'featureImages', 'filterCategories'];

    /**
     * Sections that behave like an ordered list of records.
     *
     * @var list<string>
     */
    private const ITEM_SECTIONS = ['products', 'collections', 'navItems'];

    /**
     * @var list<string>
     */
    private const ALL_SECTIONS = [
        'site',
        'navItems',
        'products',
        'collections',
        'filterCategories',
        'featureImages',
    ];

    /**
     * Assemble the full content payload keyed by section name.
     *
     * @return array<string, mixed>
     */
    public function all(): array
    {
        return [
            'site' => $this->site(),
            'navItems' => $this->navItems(),
            'products' => $this->products(),
            'collections' => $this->collections(),
            'filterCategories' => $this->filterCategories(),
            'featureImages' => $this->featureImages(),
        ];
    }

    public function isSection(string $section): bool
    {
        return in_array($section, self::ALL_SECTIONS, true);
    }

    public function isItemSection(string $section): bool
    {
        return in_array($section, self::ITEM_SECTIONS, true);
    }

    public function isUpdateableSection(string $section): bool
    {
        return in_array($section, self::UPDATEABLE_SECTIONS, true);
    }

    /**
     * Replace a whole section (site settings, feature images or filter list).
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    public function updateSection(string $section, array $data): array
    {
        return match ($section) {
            'site' => $this->updateSite($data),
            'featureImages' => $this->updateFeatureImages($data),
            'filterCategories' => $this->updateFilterCategories($data),
            default => [],
        };
    }

    /**
     * Append an item to a list section.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>|null
     */
    public function addItem(string $section, array $data): ?array
    {
        return match ($section) {
            'products' => $this->presentProduct($this->createProduct($data)),
            'collections' => $this->presentCollection($this->createCollection($data)),
            'navItems' => $this->presentNavItem($this->createNavItem($data)),
            default => null,
        };
    }

    /**
     * Update a single list item.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>|null
     */
    public function updateItem(string $section, int|string $id, array $data): ?array
    {
        return match ($section) {
            'products' => $this->updateProduct($id, $data),
            'collections' => $this->updateCollection($id, $data),
            'navItems' => $this->updateNavItem($id, $data),
            default => null,
        };
    }

    /**
     * Remove a single list item.
     *
     * @return array<string, mixed>|null
     */
    public function deleteItem(string $section, int|string $id): ?array
    {
        return match ($section) {
            'products' => $this->deleteProduct($id),
            'collections' => $this->deleteCollection($id),
            'navItems' => $this->deleteNavItem($id),
            default => null,
        };
    }

    /**
     * @return array<string, mixed>
     */
    private function site(): array
    {
        $settings = SiteSetting::query()->first();

        return $settings ? $this->presentSite($settings) : [];
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function navItems(): array
    {
        return NavItem::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (NavItem $item) => $this->presentNavItem($item))
            ->all();
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function products(): array
    {
        return Product::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (Product $product) => $this->presentProduct($product))
            ->all();
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function collections(): array
    {
        return Collection::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (Collection $collection) => $this->presentCollection($collection))
            ->all();
    }

    /**
     * @return list<string>
     */
    private function filterCategories(): array
    {
        return FilterCategory::query()
            ->orderBy('sort_order')
            ->orderBy('id')
            ->pluck('name')
            ->all();
    }

    /**
     * @return array<string, string>
     */
    private function featureImages(): array
    {
        return FeatureImage::query()
            ->orderBy('id')
            ->pluck('url', 'name')
            ->all();
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function updateSite(array $data): array
    {
        $map = [
            'businessName' => 'business_name',
            'logoUrl' => 'logo_url',
            'announcement' => 'announcement',
            'city' => 'city',
            'phoneDisplay' => 'phone_display',
            'phoneHref' => 'phone_href',
            'whatsappNumber' => 'whatsapp_number',
            'email' => 'email',
            'addressLines' => 'address_lines',
            'hours' => 'hours',
            'mapsEmbedUrl' => 'maps_embed_url',
            'mapsDirectionsUrl' => 'maps_directions_url',
            'instagramUrl' => 'instagram_url',
            'facebookUrl' => 'facebook_url',
        ];

        $attributes = [];

        foreach ($map as $apiKey => $column) {
            if (array_key_exists($apiKey, $data)) {
                $attributes[$column] = $data[$apiKey];
            }
        }

        $settings = SiteSetting::query()->first() ?? new SiteSetting;
        $settings->fill($attributes)->save();

        return $this->presentSite($settings);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, string>
     */
    private function updateFeatureImages(array $data): array
    {
        if ($data === []) {
            FeatureImage::query()->delete();

            return [];
        }

        $keys = [];

        foreach ($data as $name => $url) {
            if (! is_string($name) || ! is_string($url)) {
                continue;
            }

            $keys[] = $name;
            FeatureImage::query()->updateOrCreate(['name' => $name], ['url' => $url]);
        }

        if ($keys !== []) {
            FeatureImage::query()->whereNotIn('name', $keys)->delete();
        }

        return $this->featureImages();
    }

    /**
     * @param  array<int|string, mixed>  $data
     * @return list<string>
     */
    private function updateFilterCategories(array $data): array
    {
        $names = [];

        foreach ($data as $value) {
            if (is_string($value) && trim($value) !== '') {
                $names[] = trim($value);
            }
        }

        FilterCategory::query()->delete();

        foreach (array_values($names) as $index => $name) {
            FilterCategory::query()->create([
                'name' => $name,
                'sort_order' => $index,
            ]);
        }

        return $this->filterCategories();
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function createProduct(array $data): Product
    {
        return Product::query()->create([
            'name' => (string) ($data['name'] ?? ''),
            'category' => (string) ($data['category'] ?? ''),
            'image' => (string) ($data['image'] ?? ''),
            'alt' => $data['alt'] ?? null,
            'description' => $data['description'] ?? null,
            'all_products' => array_key_exists('allProducts', $data) ? (bool) $data['allProducts'] : true,
            'best_seller' => (bool) ($data['bestSeller'] ?? false),
            'trending' => (bool) ($data['trending'] ?? false),
            'sort_order' => ((int) Product::query()->max('sort_order')) + 1,
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>|null
     */
    private function updateProduct(int|string $id, array $data): ?array
    {
        $product = Product::query()->find($id);

        if (! $product) {
            return null;
        }

        $product->update($this->productAttributes($data));

        return $this->presentProduct($product->refresh());
    }

    /**
     * @return array<string, mixed>|null
     */
    private function deleteProduct(int|string $id): ?array
    {
        $product = Product::query()->find($id);

        if (! $product) {
            return null;
        }

        $presented = $this->presentProduct($product);
        $product->delete();

        return $presented;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function createCollection(array $data): Collection
    {
        return Collection::query()->create([
            'name' => (string) ($data['name'] ?? ''),
            'category' => (string) ($data['category'] ?? ''),
            'image' => (string) ($data['image'] ?? ''),
            'alt' => $data['alt'] ?? null,
            'description' => $data['description'] ?? null,
            'span' => $data['span'] ?? null,
            'height' => $data['height'] ?? null,
            'sort_order' => ((int) Collection::query()->max('sort_order')) + 1,
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>|null
     */
    private function updateCollection(int|string $id, array $data): ?array
    {
        $collection = Collection::query()->find($id);

        if (! $collection) {
            return null;
        }

        $collection->update($this->collectionAttributes($data));

        return $this->presentCollection($collection->refresh());
    }

    /**
     * @return array<string, mixed>|null
     */
    private function deleteCollection(int|string $id): ?array
    {
        $collection = Collection::query()->find($id);

        if (! $collection) {
            return null;
        }

        $presented = $this->presentCollection($collection);
        $collection->delete();

        return $presented;
    }

    /**
     * @param  array<string, mixed>  $data
     */
    private function createNavItem(array $data): NavItem
    {
        return NavItem::query()->create([
            'label' => (string) ($data['label'] ?? ''),
            'target' => (string) ($data['target'] ?? ''),
            'kind' => (string) ($data['kind'] ?? 'section'),
            'sort_order' => ((int) NavItem::query()->max('sort_order')) + 1,
        ]);
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>|null
     */
    private function updateNavItem(int|string $id, array $data): ?array
    {
        $item = NavItem::query()->find($id);

        if (! $item) {
            return null;
        }

        $mapped = [];

        foreach (['label' => 'label', 'target' => 'target', 'kind' => 'kind'] as $apiKey => $column) {
            if (array_key_exists($apiKey, $data)) {
                $mapped[$column] = $data[$apiKey];
            }
        }

        $item->update($mapped);

        return $this->presentNavItem($item->refresh());
    }

    /**
     * @return array<string, mixed>|null
     */
    private function deleteNavItem(int|string $id): ?array
    {
        $item = NavItem::query()->find($id);

        if (! $item) {
            return null;
        }

        $presented = $this->presentNavItem($item);
        $item->delete();

        return $presented;
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function productAttributes(array $data): array
    {
        $map = [
            'name' => 'name',
            'category' => 'category',
            'image' => 'image',
            'alt' => 'alt',
            'description' => 'description',
            'allProducts' => 'all_products',
            'bestSeller' => 'best_seller',
            'trending' => 'trending',
        ];

        $attributes = [];

        foreach ($map as $apiKey => $column) {
            if (array_key_exists($apiKey, $data)) {
                $attributes[$column] = $data[$apiKey];
            }
        }

        return $attributes;
    }

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function collectionAttributes(array $data): array
    {
        $map = [
            'name' => 'name',
            'category' => 'category',
            'image' => 'image',
            'alt' => 'alt',
            'description' => 'description',
            'span' => 'span',
            'height' => 'height',
        ];

        $attributes = [];

        foreach ($map as $apiKey => $column) {
            if (array_key_exists($apiKey, $data)) {
                $attributes[$column] = $data[$apiKey];
            }
        }

        return $attributes;
    }

    /**
     * @return array<string, mixed>
     */
    private function presentProduct(Product $product): array
    {
        return [
            'id' => $product->id,
            'name' => $product->name,
            'category' => $product->category,
            'image' => $product->image,
            'alt' => $product->alt ?? '',
            'description' => $product->description ?? '',
            'allProducts' => (bool) $product->all_products,
            'bestSeller' => (bool) $product->best_seller,
            'trending' => (bool) $product->trending,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function presentCollection(Collection $collection): array
    {
        return [
            'id' => $collection->id,
            'name' => $collection->name,
            'category' => $collection->category,
            'image' => $collection->image,
            'alt' => $collection->alt ?? '',
            'description' => $collection->description ?? '',
            'span' => $collection->span ?? '',
            'height' => $collection->height ?? '',
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function presentNavItem(NavItem $item): array
    {
        return [
            'id' => $item->id,
            'label' => $item->label,
            'target' => $item->target,
            'kind' => $item->kind,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    private function presentSite(SiteSetting $settings): array
    {
        return [
            'businessName' => $settings->business_name ?? '',
            'logoUrl' => $settings->logo_url ?? '',
            'announcement' => $settings->announcement ?? '',
            'city' => $settings->city ?? '',
            'phoneDisplay' => $settings->phone_display ?? '',
            'phoneHref' => $settings->phone_href ?? '',
            'whatsappNumber' => $settings->whatsapp_number ?? '',
            'email' => $settings->email ?? '',
            'addressLines' => $settings->address_lines ?? [],
            'hours' => $settings->hours ?? [],
            'mapsEmbedUrl' => $settings->maps_embed_url ?? '',
            'mapsDirectionsUrl' => $settings->maps_directions_url ?? '',
            'instagramUrl' => $settings->instagram_url ?? '',
            'facebookUrl' => $settings->facebook_url ?? '',
        ];
    }
}
