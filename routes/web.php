<?php

use App\Http\Controllers\Public\AnnouncementController;
use App\Http\Controllers\Public\CommodityController;
use App\Http\Controllers\Public\ContactController;
use App\Http\Controllers\Public\DocumentController;
use App\Http\Controllers\Public\GalleryController;
use App\Http\Controllers\Public\HomeController;
use App\Http\Controllers\Public\NewsController;
use App\Http\Controllers\Public\OrganizationController;
use App\Http\Controllers\Public\ProfilController;
use App\Http\Controllers\Public\WorkProgramController;
use App\Http\Controllers\SeoController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/profil', [ProfilController::class, 'index'])->name('profil');
Route::get('/visi-misi', [ProfilController::class, 'visiMisi'])->name('visi-misi');
Route::get('/struktur-organisasi', [OrganizationController::class, 'index'])->name('struktur');

Route::get('/berita', [NewsController::class, 'index'])->name('berita.index');
Route::get('/berita/{news:slug}', [NewsController::class, 'show'])->name('berita.show');

Route::get('/galeri', [GalleryController::class, 'index'])->name('galeri.index');

Route::get('/komoditas', [CommodityController::class, 'index'])->name('komoditas.index');
Route::get('/komoditas/{commodity:slug}', [CommodityController::class, 'show'])->name('komoditas.show');

Route::get('/program-kerja', [WorkProgramController::class, 'index'])->name('program.index');

Route::get('/pengumuman', [AnnouncementController::class, 'index'])->name('pengumuman.index');
Route::get('/pengumuman/{announcement:slug}', [AnnouncementController::class, 'show'])->name('pengumuman.show');

Route::get('/dokumen', [DocumentController::class, 'index'])->name('dokumen.index');
Route::get('/dokumen/{document}/download', [DocumentController::class, 'download'])->name('dokumen.download');

Route::get('/kontak', [ContactController::class, 'index'])->name('kontak.index');
Route::post('/kontak', [ContactController::class, 'store'])->name('kontak.store');

Route::get('/sitemap.xml', [SeoController::class, 'sitemap'])->name('sitemap');
Route::get('/llms.txt', [SeoController::class, 'llms'])->name('llms');
Route::get('/robots.txt', [SeoController::class, 'robots'])->name('robots');

require __DIR__.'/admin.php';
require __DIR__.'/settings.php';
