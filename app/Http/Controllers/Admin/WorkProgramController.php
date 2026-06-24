<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\WorkProgramRequest;
use App\Models\WorkProgram;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class WorkProgramController extends Controller
{
    public function index(Request $request): Response
    {
        $programs = WorkProgram::when($request->string('q')->toString(), fn ($query, string $term) => $query->where('title', 'like', "%{$term}%"))
            ->orderBy('sort_order')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/program-kerja/index', [
            'programs' => $programs,
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/program-kerja/form');
    }

    public function store(WorkProgramRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            $data['image_path'] = $request->file('image')->store('programs', 'public');
        }

        unset($data['image']);

        WorkProgram::create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Program kerja berhasil ditambahkan.')]);

        return to_route('admin.program.index');
    }

    public function edit(WorkProgram $program): Response
    {
        return Inertia::render('admin/program-kerja/form', [
            'item' => $program,
        ]);
    }

    public function update(WorkProgramRequest $request, WorkProgram $program): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($program->image_path) {
                Storage::disk('public')->delete($program->image_path);
            }
            $data['image_path'] = $request->file('image')->store('programs', 'public');
        }

        unset($data['image']);

        $program->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Program kerja berhasil diperbarui.')]);

        return to_route('admin.program.index');
    }

    public function destroy(WorkProgram $program): RedirectResponse
    {
        if ($program->image_path) {
            Storage::disk('public')->delete($program->image_path);
        }

        $program->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Program kerja berhasil dihapus.')]);

        return to_route('admin.program.index');
    }
}
