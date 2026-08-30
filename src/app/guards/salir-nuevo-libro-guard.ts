import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';
import { NuevoLibros } from '../component/nuevo-libros/nuevo-libros';

@Injectable({ providedIn: 'root' })
export class SalirNuevoLibroGuard implements CanDeactivate<NuevoLibros> {
  canDeactivate(component: NuevoLibros): boolean {
  
    return true;
  }
}