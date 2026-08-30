import { Injectable, Service } from '@angular/core';
import { Libro } from '../models/libroM';

@Injectable({ providedIn: 'root' })
export class LibrosServ {
    private libros: Libro[] = [
        { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', anio: 1967, precio: 25 },
        { titulo: 'Don Quijote', autor: 'Miguel de Cervantes', anio: 1605, precio: 30 }
    ]
    getLibros(): Libro []{
        return this.libros;
    }
    agregarLibros(libro:Libro): void {
        this.libros.push(libro);
    }
}
