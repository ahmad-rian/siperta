<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\DocumentRequest;
use App\Models\Document;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class DocumentController extends Controller
{
    public function index(Request $request): Response
    {
        $documents = Document::when($request->string('q')->toString(), fn ($query, string $term) => $query->where('title', 'like', "%{$term}%"))
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('admin/dokumen/index', [
            'documents' => $documents,
            'filters' => [
                'q' => $request->string('q')->toString(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/dokumen/form');
    }

    public function store(DocumentRequest $request): RedirectResponse
    {
        $data = $request->validated();

        $file = $request->file('file');
        $data['file_path'] = $file->store('documents', 'public');
        $data['file_size'] = $file->getSize();
        unset($data['file']);

        Document::create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Dokumen berhasil ditambahkan.')]);

        return to_route('admin.dokumen.index');
    }

    public function edit(Document $dokumen): Response
    {
        return Inertia::render('admin/dokumen/form', [
            'item' => $dokumen,
        ]);
    }

    public function update(DocumentRequest $request, Document $dokumen): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('file')) {
            if ($dokumen->file_path) {
                Storage::disk('public')->delete($dokumen->file_path);
            }
            $file = $request->file('file');
            $data['file_path'] = $file->store('documents', 'public');
            $data['file_size'] = $file->getSize();
        }

        unset($data['file']);

        $dokumen->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Dokumen berhasil diperbarui.')]);

        return to_route('admin.dokumen.index');
    }

    public function destroy(Document $dokumen): RedirectResponse
    {
        if ($dokumen->file_path) {
            Storage::disk('public')->delete($dokumen->file_path);
        }

        $dokumen->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Dokumen berhasil dihapus.')]);

        return to_route('admin.dokumen.index');
    }
}
