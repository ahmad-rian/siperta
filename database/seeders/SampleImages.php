<?php

namespace Database\Seeders;

class SampleImages
{
    /**
     * Verified Unsplash agriculture photo IDs (all resolve 200).
     *
     * @var array<int, string>
     */
    public const PHOTO_IDS = [
        '1500382017468-9049fed747ef',
        '1574943320219-553eb213f72d',
        '1625246333195-78d9c38ad449',
        '1530507629858-e4977d30e9e0',
        '1416879595882-3373a0480b5b',
        '1592982537447-7440770cbfc9',
        '1464226184884-fa280b87c399',
        '1523741543316-beb7fc7023d8',
        '1605000797499-95a51c5269ae',
        '1471193945509-9ad0617afabf',
    ];

    /**
     * Build an Unsplash image URL for the given index (deterministic) or random.
     */
    public static function photo(?int $index = null, int $width = 800, int $height = 600): string
    {
        $ids = self::PHOTO_IDS;
        $id = $index === null
            ? $ids[array_rand($ids)]
            : $ids[$index % count($ids)];

        return "https://images.unsplash.com/photo-{$id}?auto=format&fit=crop&w={$width}&h={$height}&q=80";
    }

    /**
     * Build an avatar URL for a person, using their name initials on a green background.
     */
    public static function avatar(string $name): string
    {
        $palette = ['15803d', '166534', 'ca8a04', '4d7c0f', '047857'];
        $bg = $palette[abs(crc32($name)) % count($palette)];

        return 'https://ui-avatars.com/api/?name='.urlencode($name)."&background={$bg}&color=fff&size=256&bold=true";
    }
}
