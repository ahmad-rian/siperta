export type News = {
    id: number;
    user_id: number | null;
    title: string;
    slug: string;
    excerpt: string | null;
    body: string;
    thumbnail_path: string | null;
    thumbnail_url: string | null;
    category: string;
    views: number;
    is_published: boolean;
    published_at: string | null;
    created_at: string;
    updated_at: string;
    author?: { id: number; name: string } | null;
};

export type GalleryItem = {
    id: number;
    title: string;
    description: string | null;
    image_path: string;
    image_url: string | null;
    category: string;
    taken_at: string | null;
    sort_order: number;
};

export type CommodityProduction = {
    id: number;
    commodity_id: number;
    year: number;
    harvest_area: string | number;
    production: string | number;
    productivity: string | number;
    region: string | null;
};

export type Commodity = {
    id: number;
    name: string;
    slug: string;
    type: string;
    description: string | null;
    image_path: string | null;
    image_url: string | null;
    unit: string;
    latest_production?: number | null;
    productions_count?: number;
    productions?: CommodityProduction[];
};

export type Announcement = {
    id: number;
    title: string;
    slug: string;
    body: string;
    attachment_path: string | null;
    attachment_url: string | null;
    is_pinned: boolean;
    is_published: boolean;
    published_at: string | null;
    created_at: string;
};

export type WorkProgram = {
    id: number;
    title: string;
    slug: string;
    description: string;
    icon: string | null;
    image_path: string | null;
    image_url: string | null;
    year: number;
    budget: string | number | null;
    status: string;
    sort_order: number;
    is_featured: boolean;
};

export type OrganizationMember = {
    id: number;
    parent_id: number | null;
    name: string;
    position: string;
    nip: string | null;
    photo_path: string | null;
    photo_url: string | null;
    level: number;
    sort_order: number;
};

export type ContactMessage = {
    id: number;
    name: string;
    email: string;
    phone: string | null;
    subject: string;
    message: string;
    is_read: boolean;
    replied_at: string | null;
    created_at: string;
};

export type Document = {
    id: number;
    title: string;
    description: string | null;
    file_path: string;
    file_url: string | null;
    file_size: number;
    category: string;
    downloads: number;
    created_at: string;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: { url: string | null; label: string; active: boolean }[];
};
