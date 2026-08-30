import { Component } from '@angular/core';
import { Libro } from '../../models/libroM';
import {  LibrosServ } from '../../services/librosService';
import { NgForOf } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  imports: [NgForOf ],
  selector: 'app-lista-libros',
  styleUrl: './lista-libros.css',
  templateUrl: './lista-libros.html',
})
export class ListaLibros {
  libros: Libro[] = [];

  constructor(private librosService:LibrosServ ) {}
  ngOnInit(): void {
    this.libros = this.librosService.getLibros();
  }

}
