import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  isLoginMode = signal(true);

  name = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  isLoading = signal(false);
  error = signal('');

  constructor(private router: Router) {}

  setMode(isLogin: boolean) {
    this.isLoginMode.set(isLogin);
    this.error.set('');
  }

  onLogin() {
    this.isLoading.set(true);
    this.error.set('');

    setTimeout(() => {
      if (this.email() && this.password()) {
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/cabinet']);
      } else {
        this.error.set('Введите email и пароль');
      }
      this.isLoading.set(false);
    }, 800);
  }

  onRegister() {
    this.isLoading.set(true);
    this.error.set('');

    if (this.password() !== this.confirmPassword()) {
      this.error.set('Пароли не совпадают');
      this.isLoading.set(false);
      return;
    }

    setTimeout(() => {
      if (this.name() && this.email() && this.password()) {
        localStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/cabinet']);
      } else {
        this.error.set('Заполните все поля');
      }
      this.isLoading.set(false);
    }, 800);
  }
}
