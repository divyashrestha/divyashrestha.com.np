<?php

namespace App\Notifications;

use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ContactMessageReceived extends Notification
{
    /**
     * Create a new notification instance.
     */
    public function __construct(
        public readonly string $name,
        public readonly string $email,
        public readonly string $message,
    ) {}

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject(__('New contact message from :name', ['name' => $this->name]))
            ->replyTo($this->email, $this->name)
            ->greeting(__('New contact message'))
            ->line(__('Name: :name', ['name' => $this->name]))
            ->line(__('Email: :email', ['email' => $this->email]))
            ->line(__('Message:'))
            ->line($this->message);
    }
}
