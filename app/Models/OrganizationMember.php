<?php

namespace App\Models;

use Database\Factories\OrganizationMemberFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;

class OrganizationMember extends Model
{
    /** @use HasFactory<OrganizationMemberFactory> */
    use HasFactory;

    protected $fillable = [
        'parent_id', 'name', 'position', 'nip', 'photo_path', 'level', 'sort_order',
    ];

    protected $appends = ['photo_url'];

    protected function casts(): array
    {
        return [
            'level' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(OrganizationMember::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(OrganizationMember::class, 'parent_id')->orderBy('sort_order');
    }

    public function getPhotoUrlAttribute(): ?string
    {
        if (! $this->photo_path) {
            return null;
        }

        return str_starts_with($this->photo_path, 'http')
            ? $this->photo_path
            : Storage::disk('public')->url($this->photo_path);
    }
}
