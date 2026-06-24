import { useState } from 'react';
import { FaIcon } from '@/components/ui/fa-icon';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type Props = {
    label?: string;
    name: string;
    /** Existing image URL when editing. */
    current?: string | null;
    accept?: string;
    onChange: (file: File | null) => void;
    error?: string;
};

export function ImageUpload({
    label = 'Gambar',
    name,
    current,
    accept = 'image/png,image/jpeg,image/webp',
    onChange,
    error,
}: Props) {
    const [preview, setPreview] = useState<string | null>(current ?? null);

    const handleFile = (file: File | null) => {
        onChange(file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(current ?? null);
        }
    };

    return (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <div className="flex items-center gap-4">
                <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/40">
                    {preview ? (
                        <img src={preview} alt="preview" className="size-full object-cover" />
                    ) : (
                        <FaIcon name="image" className="size-6 text-muted-foreground" />
                    )}
                </div>
                <Input
                    id={name}
                    name={name}
                    type="file"
                    accept={accept}
                    className="cursor-pointer"
                    onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
                />
            </div>
            {error && <p className={cn('text-sm text-destructive')}>{error}</p>}
        </div>
    );
}
