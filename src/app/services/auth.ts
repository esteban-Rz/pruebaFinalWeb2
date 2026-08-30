import { Injectable, Service } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Auth {
    private sesionActiva = false ;
    login(email: string , password: string): boolean {
        //validacion
        if (email === "admin@gmail.com" && password === "1234") {
            this.sesionActiva = true;
            return true;
        }
        return false;
    }
    logout (): void {
        this.sesionActiva = false ;
    }
    estaAutenticado ():boolean {
        return this.sesionActiva;
    }
}
