<?php

namespace App\Models;

use Database\Factories\WorkProgramFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class WorkProgram extends Model
{
    /** @use HasFactory<WorkProgramFactory> */
    use HasFactory;

    protected $fillable = [
        'title', 'slug', 'description', 'icon', 'image_path',
        'year', 'budget', 'status', 'sort_order', 'is_featured',
    ];

    protected $appends = ['image_url'];

    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'budget' => 'decimal:2',
            'sort_order' => 'integer',
            'is_featured' => 'boolean',
        ];
    }

    protected static function booted(): void
    {
        static::saving(function (WorkProgram $program) {
            if (blank($program->slug)) {
                $program->slug = Str::slug($program->title);
            }
        });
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
