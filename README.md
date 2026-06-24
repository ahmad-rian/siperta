# Website Resmi Dinas Pertanian TPH Provinsi Sumatera Selatan

Website resmi **Dinas Pertanian Tanaman Pangan dan Hortikultura Provinsi Sumatera Selatan** — portal publik informasi pertanian sekaligus panel admin untuk mengelola seluruh konten.

Dibangun dengan **Laravel 13 · Inertia v3 · React 19 · TypeScript · Tailwind CSS v4 · MySQL · Recharts · Font Awesome · Spatie Permission**.

---

## Fitur

### Publik
- **Beranda** — hero full-screen, statistik pertanian, berita & program unggulan, galeri, pengumuman.
- **Profil Dinas**, **Visi & Misi**, **Struktur Organisasi** (hierarki pejabat).
- **Berita Pertanian** — daftar + pencarian + filter kategori + halaman detail (penghitung views).
- **Galeri Kegiatan** — grid bento + lightbox.
- **Data Komoditas** — daftar + detail dengan grafik produksi tahunan (Recharts).
- **Program Kerja**, **Pengumuman**, **Dokumen** (unduhan + penghitung).
- **Kontak** — formulir pesan + info & peta.
- **Mode terang/gelap** dengan switch di navbar (preferensi tersimpan).
- Navigasi dikelompokkan dengan dropdown (Profil, Informasi, Data Pertanian).

### Admin
- **Dashboard** dengan grafik (area/bar/pie Recharts) & ringkasan statistik.
- **CRUD lengkap**: Berita, Galeri, Komoditas (+ data produksi), Program Kerja, Pengumuman, Struktur Organisasi, Dokumen, Pengguna.
- **Pesan masuk** dari formulir kontak (tandai dibaca / hapus).
- **Pengaturan Profil Situs** (key-value: profil, visi/misi, kontak, hero).
- **Role & Akses** (Spatie) — kelola peran + izin granular.
- **Toast** notifikasi, **dialog konfirmasi** hapus, unggah gambar dengan pratinjau.

### Hak Akses
- **Super Admin** — akses penuh termasuk Pengguna & Role.
- **Admin** — kelola seluruh konten, tanpa manajemen pengguna/role.
- Otorisasi via middleware `admin` / `superadmin` + Spatie `laravel-permission`.

### SEO & AI
- Meta description, Open Graph, Twitter Card, `theme-color`, canonical.
- Structured data JSON-LD (`GovernmentOrganization`).
- `sitemap.xml` dinamis (halaman + berita + komoditas + pengumuman).
- `robots.txt` dan `llms.txt` (ringkasan terstruktur untuk crawler AI).

---

## Persyaratan

- PHP 8.4
- Composer
- Node.js 20+ & npm
- MySQL 8 (atau MariaDB)

## Instalasi

```bash
# 1. Dependensi
composer install
npm install

# 2. Environment
cp .env.example .env   # jika belum ada .env
php artisan key:generate

# 3. Database — sesuaikan kredensial di .env, lalu buat database `siperta`
#    DB_CONNECTION=mysql, DB_DATABASE=siperta, DB_USERNAME=root, DB_PASSWORD=

# 4. Migrasi + seeder (data contoh realistis + gambar)
php artisan migrate:fresh --seed

# 5. Symlink storage untuk file unggahan
php artisan storage:link

# 6. Build / development
npm run build        # produksi
# atau jalankan dev:
composer run dev     # artisan serve + queue + vite (semua sekaligus)
```

Akses: `http://siperta.test` (Herd) atau `http://localhost:8000` (`php artisan serve`).

## Akun Default (hasil seeder)

| Role        | Email                                      | Password   |
|-------------|--------------------------------------------|------------|
| Super Admin | `superadmin@disperta.sumselprov.go.id`     | `password` |
| Admin       | `admin@disperta.sumselprov.go.id`          | `password` |

Panel admin: `/admin/dashboard` · Login: `/login`.

---

## Struktur Singkat

```
app/
  Enums/UserRole.php                 # enum role (superadmin/admin)
  Http/Controllers/Public/*          # controller halaman publik
  Http/Controllers/Admin/*           # controller CRUD admin
  Http/Controllers/SeoController.php # sitemap, robots, llms
  Http/Middleware/EnsureUserIsAdmin* # otorisasi
  Models/*                           # News, Commodity, WorkProgram, dst.
database/
  migrations/*                       # skema + spatie permission
  seeders/*                          # data contoh + SampleImages (gambar)
resources/js/
  pages/public/*                     # halaman publik (Inertia React)
  pages/admin/*                      # halaman admin (index + form per entitas)
  pages/errors/error.tsx             # halaman error bertema
  components/                        # charts, public, admin, ui (shadcn)
  layouts/                           # public-layout, app-layout, auth
routes/
  web.php                            # rute publik + SEO
  admin.php                          # rute admin (auth + role)
```

## Pengujian

```bash
php artisan test            # Pest — feature test publik, otorisasi, CRUD
vendor/bin/pint             # format kode PHP
npm run types:check         # TypeScript
```

## Teknologi

Laravel Fortify (login + reset password), Inertia SSR, Wayfinder (rute typed),
Spatie laravel-permission, Recharts, Font Awesome, sonner (toast), shadcn/ui.

> Catatan: registrasi mandiri, verifikasi email, 2FA, dan passkey dinonaktifkan — login cukup email + password (akun dibuat oleh admin).
