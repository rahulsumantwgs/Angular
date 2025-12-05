import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = 'https://localhost:7084'
  users = signal<any[]>([]); // Angular signal (reactive)

  constructor(private http: HttpClient) { }

  getUsers() {
    return this.http.get<any[]>(`${this.baseUrl}/GetUsers`)
      .subscribe(res => this.users.set(res));
  }

  addUser(user: any) {
    return this.http.post(`${this.baseUrl}/AddUser`, user);
  }

  updateUser(user: any) {
    return this.http.post(`${this.baseUrl}/EditUser`, user);
  }

  deleteUser(userId: number) {
    return this.http.delete(`${this.baseUrl}/DeleteUser/${userId}`);
  }

  checkUserExists(email: string) {
  return this.http.get<boolean>(`${this.baseUrl}/CheckUserExists?emailId=${email}`);
}

  // ---------------- States & Cities ----------------

  /** Get all states */
  getStates() {
    return this.http.get<Record<number, string>>(`${this.baseUrl}/GetStates`);
  }

  /** Get all cities */
  getCities() {
    return this.http.get<Record<number, string>>(`${this.baseUrl}/GetCities`);
  }

  /** Get cities by stateId */
  getCitiesByStateId(stateId: number) {
    return this.http.get<Record<number, string>>(
      `${this.baseUrl}/GetCity?stateId=${stateId}`
    );
  }
}
