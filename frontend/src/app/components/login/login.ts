import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginService } from '../../services/login';

@Component({
  selector: 'app-login',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'] // ✅ corrected from styleUrl to styleUrls
})
export class Login {
  loginForm: FormGroup;
  loginSuccess: boolean = false;
  loginFailed: boolean = false;

  constructor(private loginservice: LoginService) {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', Validators.required)
    });
  }

  onSubmit(): void {
    if (!this.loginForm.valid) {
      console.log("Form is invalid. Please fill in all required fields.");
      this.loginSuccess = false;
      this.loginFailed = true;
      return;
    }

    const { email, password } = this.loginForm.value;
    console.log("Attempting login with:", email);

    this.loginservice.loginUser(email, password).subscribe({
      next: (response) => {
        console.log("Login successful:", response);
        this.loginSuccess = true;
        this.loginFailed = false;

        // ✅ Pass all required fields to setLoginStatus
        this.loginservice.setLoginStatus(
          true,
          response.userId,
          response.name,
          email,
          response.token
        );
      },
      error: (err) => {
        console.error("Login failed:", err);
        this.loginSuccess = false;
        this.loginFailed = true;
      }
    });
  }
}
