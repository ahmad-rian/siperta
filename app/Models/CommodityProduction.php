<?php

namespace App\Models;

use Database\Factories\CommodityProductionFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CommodityProduction extends Model
{
    /** @use HasFactory<CommodityProductionFactory> */
    use HasFactory;

    protected $fillable = [
        'commodity_id', 'year', 'harvest_area', 'production', 'productivity', 'region',
    ];

    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'harvest_area' => 'decimal:2',
            'production' => 'decimal:2',
            'productivity' => 'decimal:2',
        ];
    }

    public function commodity(): BelongsTo
    {
        return $this->belongsTo(Commodity::class);
    }
}
