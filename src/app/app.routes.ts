import { RouterModule, Routes } from '@angular/router';
import { Login } from './component/login/login';
import { ListaLibros } from './component/lista-libros/lista-libros';
import { NuevoLibros } from './component/nuevo-libros/nuevo-libros';
import { AuthGuard } from './guards/aut-guard';
import { SalirNuevoLibroGuard } from './guards/salir-nuevo-libro-guard';
import { NgModule } from '@angular/core';

export const routes: Routes = [
     { path: 'login', component: Login },
  { path: 'libros', component: ListaLibros, canActivate: [AuthGuard] },
  { path: 'nuevo-libro', component: NuevoLibros, canActivate: [AuthGuard], canDeactivate: [SalirNuevoLibroGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
    })
export class AppRoutingModule {}