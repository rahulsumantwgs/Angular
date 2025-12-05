// // src/app/login/login.component.ts
// import { Component } from '@angular/core';
// import { Router } from '@angular/router';
// import { FormsModule } from '@angular/forms';
// import { MatCardModule } from '@angular/material/card';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';
// import { Auth } from '../../core/auth/auth';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   templateUrl: './login.html',
//   styleUrls: ['./login.css'],
//   imports: [
//     FormsModule,
//     MatCardModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatButtonModule
//   ]
// })
// export class LoginComponent {
//   username = '';
//   password = '';
//   errorMessage = '';

//   constructor(private authService: Auth, private router: Router) { }

//   onLogin(): void {
//     this.authService.login(this.username, this.password).subscribe(success => {
//       if (success) {
//         this.router.navigate(['/dashboard']);
//       } else {
//         this.router.navigate(['/errorpage']);
//       }
//     });
//   }

//   logout(): void {
//     this.authService.clearToken();  // SSR-safe
//   }

//   isLoggedIn(): boolean {
//     return this.authService.isLoggedIn();
//   }

//   getToken(): string | null {
//     return this.authService.getToken();
//   }
// }

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Auth } from '../../core/auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';

  constructor(private authService: Auth, private router: Router) {}

  onLogin(): void {
    this.errorMessage = '';

    // ✔ Using stub login (admin/admin)
    this.authService.login(this.username, this.password).subscribe(success => {

      if (success) {
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Invalid username or password. (Use admin/admin for stub login)';
      }

    });
  }
}
