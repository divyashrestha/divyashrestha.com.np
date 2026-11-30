<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use App\Notifications\ContactMessageReceived;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Notification;

class ContactController extends Controller
{
    /**
     * Handle a contact form submission.
     */
    public function store(ContactRequest $request): RedirectResponse
    {
        $data = $request->validated();

        Notification::route('mail', config('contact.to'))
            ->notify(new ContactMessageReceived(
                name: $data['name'],
                email: $data['email'],
                message: $data['message'],
            ));

        return back()->with('status', 'contact-sent');
    }
}
