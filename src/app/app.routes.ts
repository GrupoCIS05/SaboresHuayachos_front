import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio';
import { AuthGuard } from './guards/auth.guard'; 

export const routes: Routes = [
  { path: '', component: InicioComponent },

  {
    path: 'productos',
    loadComponent: () => import('./pages/productos/productos').then((m) => m.ProductosComponent),
  },
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog').then((m) => m.BlogComponent),
  },
  {
    path: 'contacto',
    loadComponent: () => import('./pages/contacto/contacto').then((m) => m.ContactoComponent),
  },
  {
    path: 'nosotros',
    loadComponent: () => import('./pages/nosotros/nosotros').then((m) => m.NosotrosComponent),
  },
  {
    path: 'carrito',
    loadComponent: () => import('./pages/carrito/carrito').then((m) => m.CarritoComponent),
  },
  {
    path: 'perfil',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/perfil/perfil').then((m) => m.PerfilComponent),
    data: { title: 'Perfil de Usuario' },
  },
  {
    path: 'pedidos',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/perfil/perfil').then((m) => m.PerfilComponent),
    data: { title: 'Mis Pedidos' },
  },
  {
    path: 'entregas',
    canActivate: [AuthGuard],
    loadComponent: () => import('./pages/perfil/perfil').then((m) => m.PerfilComponent),
    data: { title: 'Mis Entregas' },
  },
  {
    path: 'checkout/direccion',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./pages/checkout/checkout-direccion/checkout-direccion').then(
        (m) => m.CheckoutDireccionComponent
      ),
  },
  {
    path: 'checkout/revision',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./pages/checkout/checkout-revision/checkout-revision').then(
        (m) => m.CheckoutRevisionComponent
      ),
  },
  {
    path: 'checkout/pago',
    canActivate: [AuthGuard],
    loadComponent: () =>
      import('./pages/checkout/checkout-pago/checkout-pago').then((m) => m.CheckoutPagoComponent),
  },
  {
    path: 'checkout/resumen/:id',
    loadComponent: () =>
      import('./pages/checkout/checkout-resumen/checkout-resumen').then(
        (m) => m.CheckoutResumenComponent
      ),
  },

  { path: '**', redirectTo: '' },
];
