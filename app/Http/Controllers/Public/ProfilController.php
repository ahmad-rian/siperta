<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Inertia\Inertia;
use Inertia\Response;

class ProfilController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('public/profil', [
            'sejarah' => Setting::get('profil_sejarah'),
            'tupoksi' => Setting::get('profil_tupoksi'),
        ]);
    }

    public function visiMisi(): Response
    {
        return Inertia::render('public/visi-misi', [
            'visi' => Setting::get('profil_visi'),
            'misi' => json_decode((string) Setting::get('profil_misi', '[]'), true) ?: [],
        ]);
    }
}
