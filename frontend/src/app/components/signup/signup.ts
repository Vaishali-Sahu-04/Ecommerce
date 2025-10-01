// import { Component } from '@angular/core';
// import { User } from '../../../Models/User';
// import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
// import { LoginService } from '../../services/login';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-signup',
//   imports: [FormsModule, ReactiveFormsModule, CommonModule],
//   templateUrl: './signup.html',
//   styleUrl: './signup.css'
// })
// export class Signup {
//   signupForm: FormGroup;
//   signupSuccess: boolean = false;
//   signupFailed: boolean = false;

//   constructor(private loginservice: LoginService) {
//     this.signupForm = new FormGroup({
//       username: new FormControl('', Validators.required),
//       email: new FormControl('', [Validators.required, Validators.email]),
//       password: new FormControl('', Validators.required),
//       confirmPassword: new FormControl('', Validators.required),
//       termsAccepted: new FormControl(false, Validators.requiredTrue)
//     });
//   }

//   onSubmit(): void {
//     if (!this.signupForm.valid) {
//       this.signupFailed = true;
//       this.signupSuccess = false;
//       console.log("Form is invalid. Please fill all required fields correctly.");
//       return;
//     }

//     const formValues = this.signupForm.value;

//     if (formValues.password !== formValues.confirmPassword) {
//       this.signupFailed = true;
//       this.signupSuccess = false;
//       console.log("Passwords do not match.");
//       return;
//     }

//     const newUser: User = {
//       name: formValues.username,
//       email: formValues.email,
//       password: formValues.password
//     };

//     this.loginservice.registerUser(newUser).subscribe({
//       next: (response) => {
//         console.log('User successfully registered:', response);
//         this.signupSuccess = true;
//         this.signupFailed = false;
//       },
//       error: (err) => {
//         console.error('Signup failed:', err);
//         this.signupSuccess = false;
//         this.signupFailed = true;
//       }
//     });
//   }
// }

import { Component } from '@angular/core';
import { User } from '../../../Models/User';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../services/login';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'] // ✅ corrected from styleUrl to styleUrls
})
export class Signup {
  signupForm: FormGroup;
  signupSuccess: boolean = false;
  signupFailed: boolean = false;

  constructor(private loginservice: LoginService) {
    this.signupForm = new FormGroup({
      username: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required),
      confirmPassword: new FormControl('', Validators.required),
      termsAccepted: new FormControl(false, Validators.requiredTrue)
    });
  }

  onSubmit(): void {
    if (!this.signupForm.valid) {
      this.signupFailed = true;
      this.signupSuccess = false;
      console.log("Form is invalid. Please fill all required fields correctly.");
      return;
    }

    const formValues = this.signupForm.value;

    if (formValues.password !== formValues.confirmPassword) {
      this.signupFailed = true;
      this.signupSuccess = false;
      console.log("Passwords do not match.");
      return;
    }

    const newUser: User = {
      name: formValues.username,
      email: formValues.email,
      password: formValues.password
    };

    this.loginservice.registerUser(newUser).subscribe({
      next: (response) => {
        console.log('User successfully registered:', response);
        this.signupSuccess = true;
        this.signupFailed = false;
      },
      error: (err) => {
        console.error('Signup failed:', err);
        this.signupSuccess = false;
        this.signupFailed = true;
      }
    });
  }
}
