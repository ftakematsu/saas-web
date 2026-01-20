import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Message } from '../../models/message.model';
import { ChatService } from '../../services/chat.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { OnDestroy } from '@angular/core';
import { WebsocketService } from '../../../../core/services/websocket.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-chat-list',
  imports: [CommonModule, MatToolbarModule, MatIconModule, MatProgressSpinnerModule, FormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './chat-list.html',
  styleUrl: './chat-list.scss',
})

export class ChatList implements OnDestroy {
  otherUserId!: number;
  conversationId!: number;

  messages: Message[] = [];
  messageText = '';
  loading = true;

  currentUserId!: number;

  constructor(
    private route: ActivatedRoute,
    private chatService: ChatService,
    private authService: AuthService,
    private ws: WebsocketService,
    private router: Router
  ) {
    // Realiza a observação da variável observável
    this.authService.user$
      .pipe(takeUntilDestroyed()) // Garante que a observação seja encerrada quando o componente for destruído (evita memory leak)
      .subscribe((user) => {
        // Em caso de alteração, definir o usuário ID logado
        if (user) {
          this.currentUserId = user.id;
        }
      });
  }

  ngOnInit(): void {
    const user = this.authService.currentUser;

    if (!user) {
      // redirecionar pro login se quiser
      this.router.navigate(['/login']);
      return;
    }

    this.currentUserId = Number(user.id);
    this.otherUserId = Number(this.route.snapshot.paramMap.get('userId'));
    this.initConversation();
  }

  initConversation() {
    this.chatService.createOrGetConversation(this.otherUserId)
      .subscribe({
        next: (res) => {
          this.conversationId = res.id;
          this.loadMessages();
          this.listenMessages(); // Fundamental para receber mensagens em tempo real via websocket
        }
      });
  }

  loadMessages() {
    this.chatService.getMessages(this.conversationId)
      .subscribe({
        next: (res) => {
          this.messages = res.data;
          this.loading = false;
        }
      });
  }

  listenMessages() {
    this.ws
      .joinConversation(this.conversationId)
      .listen('.message.sent', (e: any) => {
        // evita duplicar mensagem enviada pelo próprio usuário
        const senderId = Number(e.message.userId);
        const currentId = Number(this.currentUserId);

        //console.log('sender:', senderId, 'current:', currentId);

        if (senderId === currentId) return;

        this.messages.push(e.message);

      });
  }

  sendMessage() {
    if (!this.messageText.trim()) return;

    const content = this.messageText;
    this.messageText = '';
    this.messages.push({
      conversationId: this.conversationId,
      userId: this.currentUserId,
      content
    });

    this.chatService.sendMessage(this.conversationId, content)
      .subscribe(() => {

      });
  }

  ngOnDestroy(): void {
    if (this.conversationId) {
      this.ws.leaveConversation(this.conversationId);
    }
  }

  isMine(message: Message): boolean {
    return message.userId === this.currentUserId;
  }
}
