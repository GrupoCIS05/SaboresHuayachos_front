import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { CarritoService } from '../../services/carrito/carrito';
import { Router } from '@angular/router';


import { LoginModalComponent } from '../modals/login-modal/login-modal';
import { RegistroModalComponent } from '../modals/registro-modal/registro-modal';
import { RecuperarModalComponent } from '../modals/recuperar-modal/recuperar-modal';
import { NuevaContrasenaModalComponent } from '../modals/nueva-contrasena-modal/nueva-contrasena-modal';

interface Usuario {
  rol: 'Cliente' | 'Administrador' | 'Empleado' | 'Repartidor';
  persona?: {
    nombre: string;
    apellido: string;
  };
}


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    LoginModalComponent,
    RegistroModalComponent,
    RecuperarModalComponent,
    NuevaContrasenaModalComponent,
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class HeaderComponent implements OnInit, OnDestroy {
  usuario: Usuario | null = null;
  carritoCantidad = 0;
  private carritoSub!: Subscription;

  constructor(private carritoService: CarritoService, private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('usuario');
    if (user) this.usuario = JSON.parse(user);

    this.carritoSub = this.carritoService.carritoCantidad$.subscribe(
      (cantidad) => (this.carritoCantidad = cantidad)
    );
  }

  ngOnDestroy(): void {
    if (this.carritoSub) this.carritoSub.unsubscribe();
  }

  cerrarSesion(): void {
  localStorage.removeItem('usuario');
  this.router.navigate(['/']);
  window.location.reload(); 
}

}
