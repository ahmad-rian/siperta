<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\OrganizationMemberRequest;
use App\Models\OrganizationMember;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class OrganizationController extends Controller
{
    public function index(): Response
    {
        $members = OrganizationMember::orderBy('level')
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('admin/struktur/index', [
            'members' => $members,
            'parents' => $members->map(fn (OrganizationMember $member) => [
                'id' => $member->id,
                'name' => $member->name,
                'position' => $member->position,
            ])->values(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/struktur/form', [
            'parents' => $this->parents(),
        ]);
    }

    public function store(OrganizationMemberRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('photo')) {
            $data['photo_path'] = $request->file('photo')->store('organization', 'public');
        }

        unset($data['photo']);

        OrganizationMember::create($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Anggota struktur berhasil ditambahkan.')]);

        return to_route('admin.struktur.index');
    }

    public function edit(OrganizationMember $struktur): Response
    {
        return Inertia::render('admin/struktur/form', [
            'item' => $struktur,
            'parents' => $this->parents(),
        ]);
    }

    public function update(OrganizationMemberRequest $request, OrganizationMember $struktur): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('photo')) {
            if ($struktur->photo_path) {
                Storage::disk('public')->delete($struktur->photo_path);
            }
            $data['photo_path'] = $request->file('photo')->store('organization', 'public');
        }

        unset($data['photo']);

        $struktur->update($data);

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Anggota struktur berhasil diperbarui.')]);

        return to_route('admin.struktur.index');
    }

    public function destroy(OrganizationMember $struktur): RedirectResponse
    {
        if ($struktur->photo_path) {
            Storage::disk('public')->delete($struktur->photo_path);
        }

        $struktur->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Anggota struktur berhasil dihapus.')]);

        return to_route('admin.struktur.index');
    }

    /**
     * Member list for the parent dropdown.
     *
     * @return Collection<int, array{id: int, name: string, position: string}>
     */
    private function parents(): Collection
    {
        return OrganizationMember::orderBy('level')
            ->orderBy('sort_order')
            ->get()
            ->map(fn (OrganizationMember $member) => [
                'id' => $member->id,
                'name' => $member->name,
                'position' => $member->position,
            ])->values();
    }
}
