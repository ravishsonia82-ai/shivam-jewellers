<?php

namespace App\Models;

use Database\Factories\SiteSettingFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'business_name',
    'logo_url',
    'announcement',
    'city',
    'phone_display',
    'phone_href',
    'whatsapp_number',
    'email',
    'address_lines',
    'hours',
    'maps_embed_url',
    'maps_directions_url',
    'instagram_url',
    'facebook_url',
])]
class SiteSetting extends Model
{
    /** @use HasFactory<SiteSettingFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'address_lines' => 'array',
            'hours' => 'array',
        ];
    }
}
