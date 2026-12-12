<?php

namespace App\Models;

use Database\Factories\NavItemFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['label', 'target', 'kind', 'sort_order'])]
class NavItem extends Model
{
    /** @use HasFactory<NavItemFactory> */
    use HasFactory;
}
