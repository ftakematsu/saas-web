import { Injectable } from '@angular/core';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';
import { environment } from '../../../environment/environment';
import { AuthService } from './auth.service';

(window as any).Pusher = Pusher;

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  echo!: Echo<'pusher'>;

  constructor(private authService: AuthService) {
    (window as any).Pusher = Pusher;

    this.echo = new Echo<'pusher'>({
      broadcaster: 'pusher',

      key: 'app-key', // 🔥 PUSHER_APP_KEY

      cluster: 'mt1',

      wsHost: environment.wsHost, // 🔥 NÃO usar "soketi" no browser
      wsPort: 6001,
      wssPort: 6001,

      forceTLS: false,
      encrypted: false,

      disableStats: true,
      enabledTransports: ['ws', 'wss'],

      authEndpoint: `${environment.wsUrl}/broadcasting/auth`,

      auth: {
        headers: {
          Authorization: `Bearer ${this.authService.getToken()}`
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
