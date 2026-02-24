import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { AuthResponse } from '../../model/auth-response';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {
  credentials ={
    user : '',
    password : ''
  }

  private authService:AuthService = inject(AuthService)
  private router : Router = inject(Router)

  constructor() { } 

  onSubmit(): void {
    console.log("credenciales : "+JSON.stringify(this.credentials))
  this.authService.login(this.credentials.user, this.credentials.password)
    .subscribe({
      next:(response:AuthResponse)=>{
        if(response.success) {
          console.log('Login exitoso');
          this.router.navigate(['/dashboard']);
        } else {
          console.log('credenciales inválidas');
        }
      },error:(err)=>{
        console.log('Error: ', err);
      }      
    });
  }
}
