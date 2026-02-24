import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import{LoginComponent} from './components/login/login.component'
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
//ruta para el login sin proteccion
{path:'login',component:LoginComponent},

//ruta para el dashboard protegida por el authGuard
{
    path:'dashboard',
    component:DashboardComponent,
    canActivate:[authGuard] //aplica la guardia de autenticacion a esta ruta
},
{path:'',redirectTo:'dashboard',pathMatch:'full'} //redirecciona la ruta raiz al dashboard

];
