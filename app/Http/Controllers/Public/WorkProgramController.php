<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\WorkProgram;
use Inertia\Inertia;
use Inertia\Response;

class WorkProgramController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('public/program-kerja', [
            'programs' => WorkProgram::orderByDesc('is_featured')->orderBy('sort_order')->latest('year')->get(),
        ]);
    }
}
