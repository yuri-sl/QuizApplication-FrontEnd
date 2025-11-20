import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService } from '../services/user.service'; // 👈 IMPORT NORMAL (sem "type")
import { type User } from '../interface/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  username = '';
  password = '';

  constructor(private userService: UserService) {} // 👈 mesmo nome da classe

  onSubmit() {
    const newUser: User = {
      id: 0,
      username: this.username,
      password: this.password,
    };

    this.userService.createUser(newUser).subscribe({
      next: (user: User) => {
        console.log('Usuário sendo criado', user);
        this.username = '';
        this.password = '';
      },
      error: (err: unknown) => {
        console.error('Erro obtido no sistema!', err);
      },
    });
  }
}
