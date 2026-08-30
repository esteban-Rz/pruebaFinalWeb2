import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {  LibrosServ } from '../../services/librosService';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-nuevo-libros',
  styleUrl: './nuevo-libros.css',
  templateUrl: './nuevo-libros.html',
})
export class NuevoLibros {
  libroForm: FormGroup;
  guardado = false;

  constructor(private fb: FormBuilder, private librosService: LibrosServ, private router: Router) {
    this.libroForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      autor: ['', Validators.required],
      anio: ['', [Validators.required, Validators.min(1901)]],
      precio: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  onSubmit(): void {
    if (this.libroForm.valid) {
      this.librosService.agregarLibros(this.libroForm.value);
      this.guardado = true;
      this.router.navigate(['/libros']);
    }
}
}
