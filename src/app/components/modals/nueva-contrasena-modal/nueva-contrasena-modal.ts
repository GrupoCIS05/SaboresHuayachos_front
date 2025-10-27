import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth';

declare var bootstrap: any;

@Component({
  selector: 'app-nueva-contrasena-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './nueva-contrasena-modal.html'
})
export class NuevaContrasenaModalComponent {
  nuevaClave = '';
  confirmarClave = '';
  error = '';
  mensaje = '';

  constructor(private authService: AuthService) {}

  actualizarContrasena(): void {
    const usuario = JSON.parse(localStorage.getItem('usuarioTemporal') || '{}');

    if (!usuario?.correo) {
      this.error = 'No se encontró la sesión temporal.';
      return;
    }

    if (this.nuevaClave !== this.confirmarClave) {
      this.error = 'Las contraseñas no coinciden.';
      return;
    }

    this.authService.cambiarContrasena(usuario.correo, this.nuevaClave).subscribe({
      next: () => {
        usuario.cambio_contrasena = 1;
        localStorage.setItem('usuario', JSON.stringify(usuario));
        localStorage.removeItem('usuarioTemporal');

        this.mensaje = 'Contraseña actualizada correctamente.';
        this.error = '';

        setTimeout(() => {
          const modal = bootstrap.Modal.getInstance(document.getElementById('modalNuevaContrasena')!);
          modal.hide();
          window.location.reload();
        }, 1500);
      },
      error: () => {
        this.error = 'Error al actualizar la contraseña.';
      }
    });
  }
}
