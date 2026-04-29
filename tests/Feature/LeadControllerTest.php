<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithoutMiddleware;
use App\Models\Lead;
use App\Models\User;
use function Pest\Laravel\actingAs;
use function Pest\Laravel\post;

uses(RefreshDatabase::class, WithoutMiddleware::class);

beforeEach(function () {
    $this->user = User::factory()->create();
});

it('can store leads with manual source', function () {
    actingAs($this->user)
        ->post(route('leads.storeList'), [
            'urls' => "Test Company, test.com\nAnother.com",
            'category' => 'My List',
            'source' => 'manual',
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('leads', [
        'company_name' => 'Test Company',
        'website_url' => 'https://test.com',
        'category_list' => 'My List',
        'source' => 'manual',
    ]);

    $this->assertDatabaseHas('leads', [
        'company_name' => 'Another.com',
        'website_url' => 'https://Another.com',
        'category_list' => 'My List',
        'source' => 'manual',
    ]);
});

it('defaults to categorized source if not provided', function () {
    actingAs($this->user)
        ->post(route('leads.storeList'), [
            'urls' => "test.com",
        ])
        ->assertRedirect();

    $this->assertDatabaseHas('leads', [
        'website_url' => 'https://test.com',
        'source' => 'categorized',
    ]);
});
