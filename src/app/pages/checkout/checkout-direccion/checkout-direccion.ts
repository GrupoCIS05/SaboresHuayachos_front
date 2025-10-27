import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth/auth';
import { CarritoService } from '../../../services/carrito/carrito';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-checkout-direccion',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './checkout-direccion.html',
  styleUrls: ['./checkout-direccion.css'],
})
export class CheckoutDireccionComponent implements OnInit {
  usuario: any = null;

  modificarDireccion = '0';
  provincias: any[] = [];
  zonas: any[] = [];
  sucursales: any[] = [];

  direccion = {
    direccion: '',
    telefono: '',
    provinciaId: null as number | null,
    zonaId: null as number | null,
    sucursalId: null as number | null,
  };
  camposCompletos(): boolean {
    return !!(
      this.direccion.direccion &&
      this.direccion.telefono &&
      this.direccion.provinciaId &&
      this.direccion.zonaId &&
      this.direccion.sucursalId
    );
  }

  constructor(
    private authService: AuthService,
    private carritoService: CarritoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = localStorage.getItem('usuario');
    if (!user) {
      Swal.fire('Atención', 'Debes iniciar sesión para continuar', 'warning');
      this.router.navigate(['/']);
      return;
    }

    this.usuario = JSON.parse(user);
    this.cargarProvincias();
  }

  cargarProvincias(): void {
    this.authService.getProvincias().subscribe({
      next: (data) => (this.provincias = data),
      error: () => Swal.fire('Error', 'No se pudieron cargar las provincias.', 'error'),
    });
  }


  cargarZonas(): void {
    this.zonas = [];
    this.sucursales = [];
    const idProvincia = this.direccion.provinciaId;
    if (!idProvincia) return;

    this.authService.getZonasPorProvincia(idProvincia).subscribe({
      next: (data) => (this.zonas = data),
      error: () => Swal.fire('Error', 'No se pudieron cargar las zonas.', 'error'),
    });
  }

 
  cargarSucursales(): void {
    this.sucursales = [];

    const idZona = this.direccion.zonaId ? Number(this.direccion.zonaId) : null;
    if (!idZona || isNaN(idZona)) {
      console.warn('Zona no válida:', this.direccion.zonaId);
      return;
    }

    this.authService.getSucursalesPorZona(idZona).subscribe({
      next: (data) => {
        this.sucursales = data;
      },
      error: (err) => {
        console.error('Error cargando sucursales:', err);
        Swal.fire('Error', 'No se pudieron cargar las sucursales.', 'error');
      },
    });
  }
  continuar(): void {
    if (this.modificarDireccion === '1') {
      const { direccion, telefono, provinciaId, sucursalId } = this.direccion;

      if (!direccion || !telefono || !provinciaId || !sucursalId) {
        Swal.fire('Campos incompletos', 'Completa todos los campos antes de continuar.', 'warning');
        return;
      }

      const updateData = {
        personaId: this.usuario.persona?.idPersona,
        direccion: this.direccion.direccion,
        telefono: this.direccion.telefono,
        provinciaId: this.direccion.provinciaId ?? undefined,
        sucursalId: this.direccion.sucursalId ?? undefined,
      };

      this.carritoService.actualizarDireccionUsuario(updateData).subscribe({
        next: () => {
          localStorage.setItem(
            'direccionEntrega',
            JSON.stringify({ ...this.direccion, modificarDireccion: '1' })
          );
          Swal.fire('Actualizado', 'Dirección actualizada correctamente.', 'success').then(() => {
            this.router.navigate(['/checkout/revision']);
          });
        },
        error: () => Swal.fire('Error', 'No se pudo actualizar la dirección.', 'error'),
      });
    } else {
      const direccionActual = {
        modificarDireccion: '0',
        direccion: this.usuario.persona?.direccion,
        telefono: this.usuario.persona?.telefono,
        provinciaId: this.usuario.persona?.provincia?.idProvincia || '',
        sucursalId: this.usuario.sucursal?.idSucursal || '',
      };

      localStorage.setItem('direccionEntrega', JSON.stringify(direccionActual));
      this.router.navigate(['/checkout/revision']);
    }
  }
}
