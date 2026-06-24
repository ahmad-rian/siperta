<?php

use App\Models\ContactMessage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

beforeEach(function () {
    $this->actingAs(User::factory()->superAdmin()->create());
});

test('message index renders', function () {
    ContactMessage::factory()->count(2)->create();

    $this->get(route('admin.pesan.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/pesan/index'));
});

test('viewing a message marks it as read', function () {
    $message = ContactMessage::factory()->create(['is_read' => false]);

    $this->get(route('admin.pesan.show', $message))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin/pesan/show'));

    $this->assertDatabaseHas('contact_messages', [
        'id' => $message->id,
        'is_read' => 1,
    ]);
});

test('message can be deleted', function () {
    $message = ContactMessage::factory()->create();

    $this->delete(route('admin.pesan.destroy', $message))
        ->assertRedirect(route('admin.pesan.index'));

    $this->assertDatabaseMissing('contact_messages', ['id' => $message->id]);
});
