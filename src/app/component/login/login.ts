import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import {  Router } from '@angular/router';
import { email } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  loginform: FormGroup;
  errorMsg = "";
  constructor (private fb: FormBuilder, private auth: Auth , private router: Router){
    this.loginform = this.fb.group ({
       email: ['', [Validators.required, Validators.email]],
       password: ['', [Validators.required, Validators.minLength(6)]]
    })
  }
  onSubmit (): void {
    if (this.loginform.valid) {
        const { email, password } = this.loginform.value;
      if (this.auth.login(email, password)) {
        this.router.navigate(['/libros']);
      } else {
        this.errorMsg = 'Credenciales incorrectas';
      }
      }
    }
}
