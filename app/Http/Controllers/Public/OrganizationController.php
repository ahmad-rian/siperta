<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\OrganizationMember;
use Inertia\Inertia;
use Inertia\Response;

class OrganizationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('public/struktur', [
            'members' => OrganizationMember::orderBy('level')->orderBy('sort_order')->get(),
        ]);
    }
}
