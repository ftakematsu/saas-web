import { Component, OnInit } from '@angular/core';
import { UsersService } from '../../services/user.service';
import { User } from '../../models/user.model';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import {MatListModule} from '@angular/material/list';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';


@Component({
  selector: 'app-users-list',
  imports: [CommonModule, MatIconModule, MatCardModule, MatButtonModule, MatListModule, MatProgressSpinnerModule ],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersList implements OnInit {
  users: User[] = [];
  loading = true;

  constructor(
    private userService: UsersService,
    private router: Router
  ) {

  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  openChat(user: User) {
    // exemplo: /chat/2
    this.router.navigate(['/chat', user.id]);
  }

}
