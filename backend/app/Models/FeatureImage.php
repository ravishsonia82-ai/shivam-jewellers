<?php

namespace App\Models;

use Database\Factories\FeatureImageFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'url'])]
class FeatureImage extends Model
{
    /** @use HasFactory<FeatureImageFactory> */
    use HasFactory;
}
