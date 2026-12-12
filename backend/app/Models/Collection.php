<?php

namespace App\Models;

use Database\Factories\CollectionFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'name',
    'category',
    'image',
    'alt',
    'description',
    'span',
    'height',
    'sort_order',
])]
class Collection extends Model
{
    /** @use HasFactory<CollectionFactory> */
    use HasFactory;
}
