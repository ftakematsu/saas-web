import { Injectable } from '@angular/core';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

(window as any).Pusher = Pusher;

@Injectable({
  providedIn: 'root'
})
export class EchoService {
  echo!: Echo<'pusher'>;

  constructor() {
    (window as any).Pusher = Pusher;

    this.echo = new Echo({
      broadcaster: 'pusher',
      key: 'PUSHER_APP_KEY',
      cluster: 'mt1', // ou o seu
      wsHost: 'localhost',
      wsPort: 6001,
      wssPort: 6001,
      forceTLS: false,
      encrypted: false,
      disableStats: true,
      enabledTransports: ['ws', 'wss'],
      authEndpoint: 'http://localhost:8000/broadcasting/auth',
      auth: {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    });
  }

  joinConversation(conversationId: number) {
    return this.echo.private(`conversation.${conversationId}`);
  }

  leaveConversation(conversationId: number) {
    this.echo.leave(`private-conversation.${conversationId}`);
  }
}
