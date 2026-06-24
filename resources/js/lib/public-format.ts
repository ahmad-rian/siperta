/**
 * Shared formatting helpers for the public-facing Dinas Pertanian pages.
 */

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
});

const numberFormatter = new Intl.NumberFormat('id-ID');

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
});

/**
 * Format an ISO date string to a localized Indonesian long date.
 */
export function formatDate(value: string | null | undefined): string {
    if (!value) {
        return '';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return '';
    }

    return dateFormatter.format(date);
}

/**
 * Format a number using Indonesian grouping.
 */
export function formatNumber(
    value: number | string | null | undefined,
): string {
    if (value === null || value === undefined || value === '') {
        return '0';
    }

    return numberFormatter.format(Number(value));
}

/**
 * Format a value as Indonesian Rupiah currency.
 */
export function formatRupiah(
    value: number | string | null | undefined,
): string {
    if (value === null || value === undefined || value === '') {
        return '';
    }

    return rupiahFormatter.format(Number(value));
}

/**
 * Strip HTML tags and truncate a string for use as a snippet.
 */
export function stripHtml(
    value: string | null | undefined,
    length = 140,
): string {
    if (!value) {
        return '';
    }

    const text = value.replace(/<[^>]+>/g, '').trim();

    return text.length > length ? `${text.slice(0, length)}…` : text;
}

/**
 * Format a byte count into a human-readable KB / MB string.
 */
export function formatFileSize(bytes: number | null | undefined): string {
    if (!bytes || bytes <= 0) {
        return '0 KB';
    }

    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(0)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Build initials from a name for use as an avatar fallback.
 */
export function initials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}
