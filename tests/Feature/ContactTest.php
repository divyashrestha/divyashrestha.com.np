<?php

use App\Notifications\ContactMessageReceived;
use Illuminate\Notifications\AnonymousNotifiable;
use Illuminate\Support\Facades\Notification;

/**
 * @return array{name: string, email: string, message: string}
 */
function validContactPayload(): array
{
    return [
        'name' => 'Jane Recruiter',
        'email' => 'jane@example.com',
        'message' => 'Hi Divya, we have a full-time Laravel role in London.',
    ];
}

test('a valid contact message sends a notification to the contact address', function () {
    Notification::fake();

    $response = $this->post(route('contact.store'), validContactPayload());

    $response
        ->assertRedirect()
        ->assertSessionHasNoErrors()
        ->assertSessionHas('status', 'contact-sent');

    Notification::assertSentOnDemand(ContactMessageReceived::class, function (ContactMessageReceived $notification, array $channels, AnonymousNotifiable $notifiable) {
        return $notification->name === 'Jane Recruiter'
            && $notification->email === 'jane@example.com'
            && $notification->message === 'Hi Divya, we have a full-time Laravel role in London.'
            && $channels === ['mail']
            && $notifiable->routes['mail'] === config('contact.to');
    });

    Notification::assertSentOnDemandTimes(ContactMessageReceived::class, 1);
});

test('an empty contact submission is rejected and sends no notification', function () {
    Notification::fake();

    $response = $this->post(route('contact.store'), []);

    $response->assertSessionHasErrors(['name', 'email', 'message']);

    Notification::assertNothingSent();
});

test('a contact message with an invalid email is rejected and sends no notification', function () {
    Notification::fake();

    $response = $this->post(route('contact.store'), [
        ...validContactPayload(),
        'email' => 'not-an-email',
    ]);

    $response->assertSessionHasErrors(['email']);

    Notification::assertNothingSent();
});

test('a contact message longer than allowed is rejected and sends no notification', function () {
    Notification::fake();

    $response = $this->post(route('contact.store'), [
        ...validContactPayload(),
        'message' => str_repeat('a', 5001),
    ]);

    $response->assertSessionHasErrors(['message']);

    Notification::assertNothingSent();
});

test('a contact name longer than allowed is rejected and sends no notification', function () {
    Notification::fake();

    $response = $this->post(route('contact.store'), [
        ...validContactPayload(),
        'name' => str_repeat('a', 256),
    ]);

    $response->assertSessionHasErrors(['name']);

    Notification::assertNothingSent();
});

test('contact submissions are rate limited', function () {
    Notification::fake();

    for ($attempt = 1; $attempt <= 6; $attempt++) {
        $this->post(route('contact.store'), validContactPayload())->assertSessionHasNoErrors();
    }

    $this->post(route('contact.store'), validContactPayload())->assertStatus(429);
});
