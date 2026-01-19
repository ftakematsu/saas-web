import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environment/environment.prod';
import { Message } from '../models/message.model';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  constructor(private http: HttpClient) {}
  
  createOrGetConversation(userId: number) {
    return this.http.post<any>(`${environment.apiUrl}/conversations`, {
      otherUserId: userId
    });
  }

  getMessages(conversationId: number): Observable<{ data: Message[] }> {
    return this.http.get<{ data: Message[] }>(
      `${environment.apiUrl}/messages/${conversationId}`
    );
  }

  sendMessage(conversationId: number, content: string) {
    return this.http.post(`${environment.apiUrl}/message`, {
      conversationId,
      content
    });
  }

}
