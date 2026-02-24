import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from "@angular/common/http"
import{ Inject} from '@angular/core'
import {AuthService} from '../services/auth.service';

export const tokenInterceptor: HttpInterceptorFn = 
    (req:HttpRequest<unknown>,next:HttpHandlerFn):Observable<HttpEvent<unknown>> => {

    const authService : AuthService = Inject(AuthService);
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