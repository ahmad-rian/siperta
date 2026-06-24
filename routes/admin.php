<?php

use App\Http\Controllers\Admin\AnnouncementController;
use App\Http\Controllers\Admin\CommodityController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\DocumentController;
use App\Http\Controllers\Admin\GalleryController;
use App\Http\Controllers\Admin\NewsController;
use App\Http\Controllers\Admin\OrganizationController;
use App\Http\Controllers\Admin\RoleController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\WorkProgramController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('berita', NewsController::class)
        ->parameters(['berita' => 'news'])
        ->except('show');

    Route::resource('galeri', GalleryController::class)
        ->parameters(['galeri' => 'galeri'])
        ->except('show');

    Route::resource('komoditas', CommodityController::class)
        ->parameters(['komoditas' => 'komoditas'])
        ->except('show');

    Route::resource('pengumuman', AnnouncementController::class)
        ->parameters(['pengumuman' => 'pengumuman'])
        ->except('show');

    Route::resource('program-kerja', WorkProgramController::class)
        ->parameters(['program-kerja' => 'program'])
        ->names('program')
        ->except('show');

    Route::resource('struktur', OrganizationController::class)
        ->parameters(['struktur' => 'struktur'])
        ->except('show');

    Route::resource('dokumen', DocumentController::class)
        ->parameters(['dokumen' => 'dokumen'])
        ->except('show');

    Route::get('pesan', [ContactMessageController::class, 'index'])->name('pesan.index');
    Route::get('pesan/{pesan}', [ContactMessageController::class, 'show'])->name('pesan.show');
    Route::patch('pesan/{pesan}/read', [ContactMessageController::class, 'markRead'])->name('pesan.read');
    Route::delete('pesan/{pesan}', [ContactMessageController::class, 'destroy'])->name('pesan.destroy');

    Route::get('profil', [SettingController::class, 'edit'])->name('profil.edit');
    Route::put('profil', [SettingController::class, 'update'])->name('profil.update');

    Route::resource('users', UserController::class)
        ->except('show')
        ->middleware('superadmin');

    Route::resource('roles', RoleController::class)
        ->except('show')
        ->middleware('superadmin');
});
