// import { Component, OnInit } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { MatButtonModule } from '@angular/material/button';
// import { MatFormFieldModule } from "@angular/material/form-field";
// import { MatInputModule } from '@angular/material/input';
// import { MatSelectModule } from '@angular/material/select';
// import { NgIf, NgFor } from '@angular/common';
// import { UserService } from '../../core/user/userservice';

// @Component({
//   selector: 'app-user',
//   templateUrl: './user.html',
//   styleUrls: ['./user.css'],
//   standalone: true,
//   imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, NgIf, NgFor]
// })
// export class UserComponent implements OnInit {

//   cities: { id: number, name: string }[] = [];
//   editCities: { id: number, name: string }[] = [];
//   states: { id: number, name: string }[] = [];
//   editingRow: number | null = null;
//   emailExists = false;

//   // Form fields
//   firstName = '';
//   lastName = '';
//   email = '';
//   pincode = '';
//   selectedState: number | null = null;
//   selectedCity: number | null = null;
//   editUserId: number | null = null;

//   editData: any = { userId: null, firstName: '', lastName: '', emailAddress: '', mobile: '', state: '', city: '' };

//   constructor(public userSvc: UserService) { }

//   ngOnInit() {
//     this.userSvc.getUsers();
//     this.loadStates();
//   }

//   loadStates() {
//     this.userSvc.getStates().subscribe(res => {
//       this.states = Object.entries(res).map(([id, name]) => ({ id: Number(id), name }));
//     });
//   }

//   onStateChange() {
//     if (!this.selectedState) {
//       this.cities = [];
//       this.selectedCity = null;
//       return;
//     }
//     this.userSvc.getCitiesByStateId(this.selectedState).subscribe(res => {
//       this.cities = Object.entries(res).map(([id, name]) => ({ id: Number(id), name }));
//       this.selectedCity = null;
//     });
//   }

//   onSubmit() {
//     if (!this.firstName || !this.lastName || !this.email || !this.pincode || !this.selectedState || !this.selectedCity) {
//       alert("All fields are required");
//       return;
//     }

//     const stateObj = this.states.find(s => s.id === this.selectedState);
//     const cityObj = this.cities.find(c => c.id === this.selectedCity);

//     if (!stateObj || !cityObj) { alert("Invalid state or city selection"); return; }

//     const user = { firstName: this.firstName, lastName: this.lastName, emailAddress: this.email, mobile: this.pincode, state: stateObj.name, city: cityObj.name };

//     if (this.editUserId !== null) {
//       this.userSvc.updateUser(user).subscribe(() => {
//         alert("User updated successfully");
//         this.userSvc.getUsers();
//         this.clearForm();
//       });
//       return;
//     }

//     this.userSvc.addUser(user).subscribe({
//       next: () => { alert("User added successfully!"); this.userSvc.getUsers(); this.clearForm(); },
//       error: (err) => { console.error(err); alert("Error adding user"); }
//     });
//   }

//   clearForm() {
//     this.firstName = '';
//     this.lastName = '';
//     this.email = '';
//     this.pincode = '';
//     this.selectedState = null;
//     this.selectedCity = null;
//     this.cities = [];
//     this.editUserId = null;
//   }

//   startInlineEdit(u: any) {
//     this.editingRow = u.userId;
//     this.editData = { ...u };

//     const stateObj = this.states.find(s => s.name === u.state);
//     this.editData.state = stateObj ? Number(stateObj.id) : null;

//     if (this.editData.state !== null) {
//       this.userSvc.getCitiesByStateId(this.editData.state).subscribe(res => {
//         this.editCities = Object.entries(res).map(([id, name]) => ({ id: Number(id), name }));
//         const cityObj = this.editCities.find(c => c.name === u.city);
//         this.editData.city = cityObj ? Number(cityObj.id) : null;
//       });
//     } else {
//       this.editCities = [];
//       this.editData.city = null;
//     }
//   }

//   onEditStateChange() {
//     if (!this.editData.state) return;
//     this.userSvc.getCitiesByStateId(this.editData.state).subscribe(res => {
//       this.editCities = Object.entries(res).map(([id, name]) => ({ id: Number(id), name }));
//       this.editData.city = null;
//     });
//   }

//   saveInline() {
//     const stateObj = this.states.find(s => s.id === this.editData.state);
//     const cityObj = this.editCities.find(c => c.id === this.editData.city);

//     if (!stateObj || !cityObj) { alert("Invalid state or city"); return; }

//     const payload = { ...this.editData, state: stateObj.name, city: cityObj.name };

//     this.userSvc.updateUser(payload).subscribe({
//       next: () => { alert("Updated Successfully"); this.userSvc.getUsers(); this.editingRow = null; },
//       error: (err) => { console.error(err); alert("Error updating user"); }
//     });
//   }

//   cancelInline() { this.editingRow = null; }

//   checkEmail(em?: any) {
//     if (!this.email) return;
//     this.userSvc.checkUserExists(this.email).subscribe((exists: boolean) => {
//       this.emailExists = exists;
//       if (exists) em.control.setErrors({ emailExists: true });
//       else em.control.setErrors(null);
//     });
//   }
// }
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-user',
  templateUrl: './user.html',
  styleUrls: ['./user.css'],
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    NgIf,
    NgFor
  ]
})
export class UserComponent implements OnInit {

  // ⭐ STUB STATES
  states = [
    { id: 1, name: "Maharashtra" },
    { id: 2, name: "Karnataka" }
  ];

  // ⭐ STUB CITIES by STATE
  allCities: any = {
    1: [
      { id: 101, name: "Mumbai" },
      { id: 102, name: "Pune" }
    ],
    2: [
      { id: 201, name: "Bengaluru" },
      { id: 202, name: "Mangalore" }
    ]
  };

  cities: any[] = [];
  editCities: any[] = [];

  // Form data
  editingRow: number | null = null;
  emailExists = false;

  firstName = '';
  lastName = '';
  email = '';
  pincode = '';
  selectedState: number | null = null;
  selectedCity: number | null = null;

  editUserId: number | null = null;

  editData: any = {
    userId: null,
    firstName: '',
    lastName: '',
    emailAddress: '',
    mobile: '',
    state: '',
    city: ''
  };

  // ⭐ STUB USER LIST
  users = [
    {
      userId: 1,
      firstName: "Rahul",
      lastName: "Sumant",
      emailAddress: "rahul@example.com",
      mobile: "411001",
      state: "Maharashtra",
      city: "Pune"
    },
    {
      userId: 1,
      firstName: "Rahul1",
      lastName: "Sumant1",
      emailAddress: "rahul2@example.com",
      mobile: "411005",
      state: "Maharashtra",
      city: "Pune"
    }
  ];

  constructor() {}

  ngOnInit() {
    // no service calls needed
    this.loadStates();
  }

  loadStates() { /* stub already loaded */ }

  onStateChange() {
    this.cities = this.allCities[this.selectedState!] || [];
    this.selectedCity = null;
  }

  onSubmit() {
    if (!this.firstName || !this.lastName || !this.email
      || !this.pincode || !this.selectedState || !this.selectedCity) {
      alert("All fields required");
      return;
    }

    const stateObj = this.states.find(s => s.id === this.selectedState);
    const cityObj = this.cities.find(c => c.id === this.selectedCity);

    const user = {
      userId: this.users.length + 1,
      firstName: this.firstName,
      lastName: this.lastName,
      emailAddress: this.email,
      mobile: this.pincode,
      state: stateObj!.name,
      city: cityObj!.name
    };

    if (this.editUserId) {
      let index = this.users.findIndex(u => u.userId === this.editUserId);
      this.users[index] = { ...user, userId: this.editUserId };
      alert("User updated (stub)");
    } else {
      this.users.push(user);
      alert("User added (stub)");
    }

    this.clearForm();
  }

  clearForm() {
    this.firstName = '';
    this.lastName = '';
    this.email = '';
    this.pincode = '';
    this.selectedState = null;
    this.selectedCity = null;
    this.cities = [];
    this.editUserId = null;
  }

  startInlineEdit(u: any) {
    this.editingRow = u.userId;
    this.editData = { ...u };

    const stateObj = this.states.find(s => s.name === u.state);
    if (stateObj) {
      this.editCities = this.allCities[stateObj.id] || [];
      const cityObj = this.editCities.find(c => c.name === u.city);

      this.editData.state = stateObj.id;
      this.editData.city = cityObj ? cityObj.id : null;
    }
  }

  onEditStateChange() {
    this.editCities = this.allCities[this.editData.state] || [];
    this.editData.city = null;
  }

  saveInline() {
    const stateObj = this.states.find(s => s.id === this.editData.state);
    const cityObj = this.editCities.find(c => c.id === this.editData.city);

    const updated = {
      ...this.editData,
      state: stateObj!.name,
      city: cityObj!.name
    };

    let index = this.users.findIndex(u => u.userId === this.editData.userId);
    this.users[index] = updated;

    alert("Inline updated (stub)");
    this.editingRow = null;
  }

  cancelInline() {
    this.editingRow = null;
  }

  // Email checker (stub)
  checkEmail(em?: any) {
    this.emailExists = this.users.some(u => u.emailAddress === this.email);
    if (this.emailExists) {
      em.control.setErrors({ emailExists: true });
    } else {
      em.control.setErrors(null);
    }
  }
}
