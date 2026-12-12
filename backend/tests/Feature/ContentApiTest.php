<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\Collection;
use App\Models\FeatureImage;
use App\Models\FilterCategory;
use App\Models\NavItem;
use App\Models\Product;
use App\Models\SiteSetting;
use Database\Seeders\ContentSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ContentApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_content_endpoint_returns_every_section(): void
    {
        SiteSetting::factory()->create(['business_name' => 'Shivam Jewellers']);
        Product::factory()->create([
            'name' => 'Ring',
            'category' => 'Rings',
            'best_seller' => true,
        ]);
        Collection::factory()->create(['name' => 'Gold', 'category' => 'Gold Jewellery']);
        NavItem::factory()->create(['label' => 'Home', 'target' => 'home', 'kind' => 'section']);
        FilterCategory::factory()->create(['name' => 'Gold Jewellery']);
        FeatureImage::factory()->create([
            'name' => 'hero',
            'url' => 'https://example.com/hero.jpg',
        ]);

        $this->getJson('/api/content')
            ->assertOk()
            ->assertJsonPath('site.businessName', 'Shivam Jewellers')
            ->assertJsonPath('products.0.name', 'Ring')
            ->assertJsonPath('products.0.bestSeller', true)
            ->assertJsonPath('products.0.allProducts', true)
            ->assertJsonPath('collections.0.name', 'Gold')
            ->assertJsonPath('navItems.0.label', 'Home')
            ->assertJsonPath('filterCategories.0', 'Gold Jewellery')
            ->assertJsonPath('featureImages.hero', 'https://example.com/hero.jpg');
    }

    public function test_authenticated_admin_can_manage_products(): void
    {
        $token = $this->loginAsAdmin();

        $created = $this->withHeader('X-Admin-Token', $token)
            ->postJson('/api/content/products', [
                'name' => 'Bangle',
                'category' => 'Rings & Bangles',
                'image' => 'https://example.com/bangle.jpg',
                'description' => 'A bangle',
                'allProducts' => true,
                'bestSeller' => true,
                'trending' => false,
            ])
            ->assertCreated()
            ->assertJsonPath('name', 'Bangle')
            ->assertJsonPath('bestSeller', true);

        $id = $created->json('id');

        $this->withHeader('X-Admin-Token', $token)
            ->putJson("/api/content/products/{$id}", [
                'name' => 'Gold Bangle',
                'trending' => true,
            ])
            ->assertOk()
            ->assertJsonPath('name', 'Gold Bangle')
            ->assertJsonPath('trending', true);

        $this->assertDatabaseHas('products', ['id' => $id, 'name' => 'Gold Bangle']);

        $this->withHeader('X-Admin-Token', $token)
            ->deleteJson("/api/content/products/{$id}")
            ->assertOk();

        $this->assertDatabaseMissing('products', ['id' => $id]);
    }

    public function test_authenticated_admin_can_update_site_feature_images_and_filters(): void
    {
        $token = $this->loginAsAdmin();

        $this->withHeader('X-Admin-Token', $token)
            ->putJson('/api/content/site', [
                'businessName' => 'Updated',
                'addressLines' => ['Line 1'],
                'hours' => [['days' => 'Mon', 'time' => '10-6']],
            ])
            ->assertOk()
            ->assertJsonPath('businessName', 'Updated')
            ->assertJsonPath('addressLines.0', 'Line 1');

        $this->withHeader('X-Admin-Token', $token)
            ->putJson('/api/content/featureImages', [
                'hero' => 'https://example.com/hero.jpg',
                'heroMobile' => 'https://example.com/mobile.jpg',
            ])
            ->assertOk()
            ->assertJsonPath('hero', 'https://example.com/hero.jpg')
            ->assertJsonPath('heroMobile', 'https://example.com/mobile.jpg');

        $this->withHeader('X-Admin-Token', $token)
            ->putJson('/api/content/filterCategories', ['All', 'Gold Jewellery'])
            ->assertOk()
            ->assertJsonPath('0', 'All')
            ->assertJsonPath('1', 'Gold Jewellery');
    }

    public function test_authenticated_admin_can_manage_navigation_and_collections(): void
    {
        $token = $this->loginAsAdmin();

        $nav = $this->withHeader('X-Admin-Token', $token)
            ->postJson('/api/content/navItems', [
                'label' => 'Contact',
                'target' => 'contact',
                'kind' => 'section',
            ])
            ->assertCreated();

        $this->withHeader('X-Admin-Token', $token)
            ->deleteJson("/api/content/navItems/{$nav->json('id')}")
            ->assertOk();

        $collection = $this->withHeader('X-Admin-Token', $token)
            ->postJson('/api/content/collections', [
                'name' => 'Diamond',
                'category' => 'Diamond Jewellery',
                'image' => 'https://example.com/diamond.jpg',
            ])
            ->assertCreated();

        $this->withHeader('X-Admin-Token', $token)
            ->putJson("/api/content/collections/{$collection->json('id')}", [
                'name' => 'Diamond Set',
            ])
            ->assertOk()
            ->assertJsonPath('name', 'Diamond Set');
    }

    public function test_item_writes_require_a_valid_token_and_section(): void
    {
        $this->postJson('/api/content/products', [
            'name' => 'Ring',
            'category' => 'Rings',
            'image' => 'https://example.com/ring.jpg',
        ])->assertUnauthorized();

        $this->withHeader('X-Admin-Token', $this->loginAsAdmin())
            ->postJson('/api/content/site', [])
            ->assertStatus(400);
    }

    public function test_content_seeder_populates_the_new_tables(): void
    {
        $this->seed(ContentSeeder::class);

        $this->assertGreaterThan(0, Product::query()->count());
        $this->assertGreaterThan(0, Collection::query()->count());
        $this->assertGreaterThan(0, NavItem::query()->count());
        $this->assertGreaterThan(0, FilterCategory::query()->count());
        $this->assertGreaterThan(0, FeatureImage::query()->count());
        $this->assertSame(1, SiteSetting::query()->count());
        $this->assertSame('Shivam Jewellers', SiteSetting::query()->first()->business_name);
    }

    private function loginAsAdmin(): string
    {
        Admin::factory()->create([
            'username' => 'owner',
            'email' => null,
            'password' => 'secret123',
        ]);

        return $this->postJson('/api/auth/login', [
            'email' => 'owner',
            'password' => 'secret123',
        ])->json('token');
    }
}
