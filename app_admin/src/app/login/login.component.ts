import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';
  password = '';
  message = '';

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.message = '';

    if (!this.email || !this.password) {
      this.message = 'Please enter your email and password.';
      return;
    }

    this.authenticationService.login(
      this.email,
      this.password
    ).subscribe({
      next: () => {
        this.password = '';
        this.router.navigate(['/']);
      },
      error: () => {
        this.message = 'Login failed. Check your email and password.';
      }
    });
  }
}