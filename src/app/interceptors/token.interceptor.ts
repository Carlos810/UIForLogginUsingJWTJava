import { HttpInterceptorFn, HttpRequest, HttpHandlerFn, HttpEvent } from "@angular/common/http"
import { inject } from '@angular/core'
import { Observable } from 'rxjs';
import {AuthService} from '../services/auth.service';

export const tokenInterceptor: HttpInterceptorFn = 
    (req:HttpRequest<unknown>,next:HttpHandlerFn):Observable<HttpEvent<unknown>> => {

    const authService : AuthService = inject(AuthService);
    const token: string|null = authService.getToken();

    if(token) {
        //CLONA SOLICITUD PARA AÑADIR EL ANCABEZADO DE AUTORIZACION
        req = req.clone({
            setHeaders : {
                "Authorization": `Bearer ${token}` 
            }
        })

    }
    return next(req);
}