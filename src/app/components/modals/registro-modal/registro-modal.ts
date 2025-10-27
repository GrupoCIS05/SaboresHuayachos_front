import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth';
import Swal from 'sweetalert2';
import { HttpClientModule } from '@angular/common/http';

declare var bootstrap: any;

@Component({
  selector: 'app-registro-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './registro-modal.html',
})
export class RegistroModalComponent implements OnInit {
  cliente: any = {
    nombre: '',
    apellido: '',
    tipoDocumento: 'DNI',
    numeroDocumento: '',
    correo: '',
    contrasena: '',
    direccion: '',
    telefono: '',
    provinciaId: '',
    zonaId: '',
    sucursalId: '',
  };

  provincias: any[] = [];
  zonas: any[] = [];
  sucursales: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.cargarProvincias();
  }


  cargarProvincias(): void {
    this.authService.getProvincias().subscribe({
      next: (data) => {
        this.provincias = data;
      },
      error: (err) => console.error('Error cargando provincias', err),
    });
  }


  cargarZonasPorProvincia(): void {
    const idProvincia = this.cliente.provinciaId;
    if (!idProvincia) {
      this.zonas = [];
      this.sucursales = []; 
      return;
    }

    this.authService.getZonasPorProvincia(idProvincia).subscribe({
      next: (data) => {
        this.zonas = data;
        this.sucursales = []; 
      },
      error: (err) => console.error(' Error cargando zonas', err),
    });
  }


  cargarSucursalesPorZona(): void {
    const idZona = this.cliente.zonaId;
    if (!idZona) {
      this.sucursales = [];
      return;
    }

    this.authService.getSucursalesPorZona(idZona).subscribe({
      next: (data) => {
        this.sucursales = data;
      },
      error: (err) => console.error(' Error cargando sucursales', err),
    });
  }

  registrar(): void {
    this.authService.registrarCliente(this.cliente).subscribe({
      next: (resp) => {
        Swal.fire({
          icon: 'success',
          title: 'Registro exitoso',
          text: '¡Bienvenido a Sabores Los Huayachos!',
        });

        const modal = bootstrap.Modal.getInstance(document.getElementById('modalRegistro'));
        modal?.hide();
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Error en el registro',
          text: 'No se pudo completar el registro. Verifique los datos.',
        });
      },
    });
  }
}
