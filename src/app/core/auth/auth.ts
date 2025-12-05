// // src/app/auth.service.ts
// import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
// import { Router } from '@angular/router';
// import { BehaviorSubject, Observable, of } from 'rxjs';
// import { tap } from 'rxjs/operators';
// import { isPlatformBrowser } from '@angular/common';

// @Injectable({
//   providedIn: 'root'
// })
// export class Auth {
//   private TOKEN_KEY = 'auth_token';
//   private loggedIn = false;
//   private loggedInUser$ = new BehaviorSubject<string | null>(null);
//   constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: any) { }

//   login(username: string, password: string): Observable<boolean> {
//     if (username === 'admin' && password === 'admin') {

//       return of(true).pipe(
//         tap(() => {
//           this.loggedIn = true;
//           this.loggedInUser$.next(username);
//           this.setToken('dummy-token'); // SSR-safe
//         })
//       );

//     } else {

//       return of(false).pipe(
//         tap(() => {
//           this.loggedIn = false;
//           this.loggedInUser$.next(null);
//           this.clearToken(); // SSR-safe
//         })
//       );

//     }
//   }

//   // SSR-safe storage
//   setToken(token: string) {
//     if (isPlatformBrowser(this.platformId)) {
//       const expiry = new Date().getTime() + 1 * 60 * 1000; // 20 minutes in ms
//       localStorage.setItem(this.TOKEN_KEY, token);
//       localStorage.setItem(this.TOKEN_KEY + '_expiry', expiry.toString());
//     }
//   }

//   isLoggedIn(): boolean {
//     return !!this.getToken();
//   }


//   getToken(): string | null {
//     if (!isPlatformBrowser(this.platformId)) return null;

//     const token = localStorage.getItem(this.TOKEN_KEY);
//     const expiryStr = localStorage.getItem(this.TOKEN_KEY + '_expiry');

//     if (token && expiryStr) {
//       const expiry = parseInt(expiryStr, 10);
//       const now = new Date().getTime();

//       if (now > expiry) {
//         this.clearToken(); // token expired
//         return null;
//       }
//       return token;
//     }

//     return null;
//   }


//   clearToken() {
//     if (isPlatformBrowser(this.platformId)) {
//       localStorage.removeItem(this.TOKEN_KEY);
//     }
//   }

//   getLoggedInUser(): Observable<string | null> {
//     return this.loggedInUser$.asObservable();
//   }

//   logout() {
//     this.loggedInUser$.next(null);
//   }
// }
// src/app/auth.service.ts
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private TOKEN_KEY = 'auth_token';
  private TOKEN_EXP_KEY = 'auth_token_expiry';

  private loggedInUser$ = new BehaviorSubject<string | null>(null);

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: any
  ) {}

  // ------------------------
  // LOGIN (stub)
  // ------------------------
  login(username: string, password: string): Observable<boolean> {
    const success = username === 'admin' && password === 'admin';

    return of(success).pipe(
      tap(() => {
        if (success) {
          this.setToken('dummy-token'); // SSR safe
          this.loggedInUser$.next(username);
        } else {
          this.clearToken();
          this.loggedInUser$.next(null);
        }
      })
    );
  }

  // ------------------------
  // TOKEN SETTER (SSR safe)
  // ------------------------
  setToken(token: string) {
    if (isPlatformBrowser(this.platformId)) {
      const expiry = new Date().getTime() + 20 * 60 * 1000; // 20 min expiry
      localStorage.setItem(this.TOKEN_KEY, token);
      localStorage.setItem(this.TOKEN_EXP_KEY, expiry.toString());
    }
  }

  // ------------------------
  // CHECK LOGGED IN
  // ------------------------
  isLoggedIn(): boolean {
    return this.getToken() !== null;
  }

  // ------------------------
  // GET TOKEN WITH EXPIRY CHECK
  // ------------------------
  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const token = localStorage.getItem(this.TOKEN_KEY);
    const expStr = localStorage.getItem(this.TOKEN_EXP_KEY);

    if (!token || !expStr) {
      return null;
    }

    const expiry = parseInt(expStr, 10);
    const now = new Date().getTime();

    if (now > expiry) {
      this.clearToken(); // remove expired token
      return null;
    }

    return token;
  }

  // ------------------------
  // CLEAR TOKEN
  // ------------------------
  clearToken() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.TOKEN_EXP_KEY);
    }
  }

  // ------------------------
  // GET LOGGED IN USER (Observable)
  // ------------------------
  getLoggedInUser(): Observable<string | null> {
    return this.loggedInUser$.asObservable();
  }

  // ------------------------
  // LOGOUT
  // ------------------------
  logout() {
    this.clearToken();
    this.loggedInUser$.next(null);
    this.router.navigate(['/login']);
  }
}
