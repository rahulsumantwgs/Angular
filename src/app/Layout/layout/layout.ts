import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Dashboard } from '../../features/dashboard/dashboard';
import { Auth } from '../../core/auth/auth';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet, Sidebar, Header, Footer],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {
  constructor(private router: Router, private authService: Auth) { }

  logout() {
    this.authService.clearToken();   // CLEAR TOKEN SAFELY USING SERVICE
    this.router.navigate(['/login']); // REDIRECT TO LOGIN PAGE
  }
}
