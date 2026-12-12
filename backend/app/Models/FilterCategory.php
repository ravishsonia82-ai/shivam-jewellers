<?php

namespace App\Models;

use Database\Factories\FilterCategoryFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['name', 'sort_order'])]
class FilterCategory extends Model
{
    /** @use HasFactory<FilterCategoryFactory> */
    use HasFactory;
}
