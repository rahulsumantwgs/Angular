// import { Component, OnInit } from '@angular/core';
// import { Auth } from '../../core/auth/auth';
// import { SalesComponent} from '../sales/sales';
// import { CommonModule } from '@angular/common';
// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule,SalesComponent],
//   templateUrl: './dashboard.html',
//   styleUrl: './dashboard.css'
// })
// export class Dashboard implements OnInit {
//   username: string | null = null;

//   constructor(private authService: Auth) { }

//   ngOnInit(): void {
//     this.authService.getLoggedInUser().subscribe(user => {
//       this.username = user;
//     });
//   }

// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalesComponent } from '../sales/sales';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SalesComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  // ⭐ Stub username instead of calling AuthService
  username: string | null = null;

  constructor() {}

  ngOnInit(): void {
    // Load STUB username
    this.username = "Rahul Sumant";   // ← You can change this
  }

}
