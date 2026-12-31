// import { Routes } from '@angular/router';
// import { authGuard } from './core/guards/auth.guard';

// export const routes: Routes = [
//   { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
//   { path: 'detalle/:id', loadComponent: () => import('./pages/detalle-producto/detalle-producto.component').then(m => m.DetalleProductoComponent) },
//   { path: 'catalogo', loadComponent: () => import('./pages/catalog/catalog.component').then(m => m.CatalogComponent) },
//   { path: 'admin/gestionar', loadComponent: () => import('./pages/admin-panel/admin-panel.component').then(m => m.AdminPanelComponent), canActivate: [authGuard] },
//   { path: '**', redirectTo: '' }
// ];
import { Routes } from '@angular/router';
import { LayoutDefaultComponent } from './shared/templates/layout-default/layout-default.component';
import { LayoutAuthComponent } from './shared/templates/layout-auth/layout-auth.component';

import { HomeComponent } from './pages/home/home.component';
import { CatalogComponent } from './pages/catalog/catalog.component';
import { DetalleProductoComponent } from './pages/detalle-producto/detalle-producto.component';
import { AdminPanelComponent } from './pages/admin-panel/admin-panel.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';

import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  // 🌐 PÚBLICO (con footer/navbar)
  {
    path: 'catalogo',
    component: LayoutDefaultComponent,
    children: [
      // { path: '', component: HomeComponent }, // 👈 HOME aquí
      { path: '', component: CatalogComponent },
      { path: 'detalle/:id', component: DetalleProductoComponent }
    ]
  },

  // 🔐 AUTH (sin footer)
  {
    path: '',
    component: LayoutAuthComponent,
    children: [
      
      // // { path: 'login', component: AdminLoginComponent }
      // { path: '',
      //   loadChildren: () => import('./pages/home/home.component').then(m => m.HomeComponent) }

      { 
        path: '', 
        loadComponent: () => import('./pages/home/home.component')
          .then(m => m.HomeComponent) 
      },
    ]
  },

  // ⚙️ ADMIN (protegido)
  {
    path: 'admin',
    component: LayoutDefaultComponent, // puedes cambiar luego a layout-admin
    children: [
      {
        path: 'gestionar',
        component: AdminPanelComponent,
        // canActivate: [authGuard]
      }
    ]
  },

  // 🔁 fallback
  { path: '**', redirectTo: '' }

];