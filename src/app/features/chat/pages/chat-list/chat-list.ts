import { Component } from '@angular/core';
import { Message } from '../../models/message.model';
import { ChatService } from '../../services/chat.service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { OnDestroy } from '@angular/core';
import { WebsocketService } from '../../../../core/services/websocket.service';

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

  currentUserId = 1;

  constructor(
    private route: ActivatedRoute,
    private chatService: ChatService,
    private ws: WebsocketService,
  ) {}

  ngOnInit(): void {
    this.otherUserId = Number(this.route.snapshot.paramMap.get('userId'));
    this.initConversation();
    this.ws.echo
          .private(`conversation.${this.conversationId}`)
          .listen('MessageSent', (e: any) => {
            this.messages.push(e.message);
          });
  }

  initConversation() {
    this.chatService.createOrGetConversation(this.otherUserId)
      .subscribe({
        next: (res) => {
          this.conversationId = res.id;
          this.loadMessages();
          this.listenMessages(); // 👈 aqui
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
        if (e.message.userId !== this.currentUserId) {
          this.messages.push(e.message);
        }
      });
  }

  sendMessage() {
    if (!this.messageText.trim()) return;

    const content = this.messageText;
    this.messageText = '';

    this.chatService.sendMessage(this.conversationId, content)
      .subscribe(() => {
        this.messages.push({
          conversationId: this.conversationId,
          userId: this.currentUserId,
          content
        });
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
