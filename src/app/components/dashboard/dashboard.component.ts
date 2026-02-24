import { CommonModule } from '@angular/common';
import { Component , inject , OnInit} from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
 
  user_id : string | null = null;
  //Cambio: inyeccion usando inject (preferido en Standalone)
  private authService :AuthService = inject(AuthService);
  private router : Router = inject(Router);

  constructor() { }

  ngOnInit(): void {
    //recupera el id del usuario si se guardo durante el login
    this.user_id  = localStorage.getItem('user_id');

  }

  logout():void{
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
