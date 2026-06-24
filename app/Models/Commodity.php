<?php

namespace App\Models;

use Database\Factories\CommodityFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Commodity extends Model
{
    /** @use HasFactory<CommodityFactory> */
    use HasFactory;

    protected $fillable = [
        'name', 'slug', 'type', 'description', 'image_path', 'unit',
    ];

    protected $appends = ['image_url'];

    protected static function booted(): void
    {
        static::saving(function (Commodity $commodity) {
            if (blank($commodity->slug)) {
                $commodity->slug = Str::slug($commodity->name);
            }
        });
    }

    public function productions(): HasMany
    {
        return $this->hasMany(CommodityProduction::class);
    }

    public function getImageUrlAttribute(): ?string
    {
        if (! $this->image_path) {
            return null;
        }

        return str_starts_with($this->image_path, 'http')
            ? $this->image_path
            : Storage::disk('public')->url($this->image_path);
    }
}
