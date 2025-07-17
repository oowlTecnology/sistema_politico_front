import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'registro',
    children: [
      {
        path: 'registro-dirigentes',
        loadComponent: () => import('./registro-dirigentes/registro-dirigentes.component').then(m => m.RegistroDirigentesComponent)
      }
    ]
  }
  // Puedes agregar más rutas aquí
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PoliticalRoutingModule {}
