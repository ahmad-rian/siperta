<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\Document;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DocumentController extends Controller
{
    public function index(Request $request): Response
    {
        $documents = Document::query()
            ->when($request->string('category')->toString(), fn ($query, string $cat) => $query->where('category', $cat))
            ->latest()
            ->get();

        return Inertia::render('public/dokumen', [
            'documents' => $documents,
            'categories' => Document::distinct()->orderBy('category')->pluck('category'),
            'filters' => ['category' => $request->string('category')->toString()],
        ]);
    }

    public function download(Document $document): StreamedResponse
    {
        abort_unless(Storage::disk('public')->exists($document->file_path), 404);

        $document->increment('downloads');

        return Storage::disk('public')->download($document->file_path);
    }
}
