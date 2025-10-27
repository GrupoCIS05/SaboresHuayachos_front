import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth';
import Swal from 'sweetalert2';

declare var bootstrap: any;

@Component({
  selector: 'app-login-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-modal.html',
})
export class LoginModalComponent {
  correo: string = '';
  contrasena: string = '';
  error: string = '';

  constructor(private authService: AuthService) {}

  login(): void {
    if (!this.correo || !this.contrasena) {
      this.error = 'Debe ingresar su correo y contraseña.';
      return;
    }

    this.error = '';

    this.authService.login(this.correo, this.contrasena).subscribe({
      next: (usuario) => {
        console.log('Usuario recibido del servidor:', usuario);

        if (!usuario || !usuario.correo) {
          this.error = 'Credenciales inválidas.';
          Swal.fire({
            icon: 'error',
            title: 'Error de inicio de sesión',
            text: this.error,
          });
          return;
        }

        const modalLogin = bootstrap.Modal.getInstance(
          document.getElementById('modalLogin')
        );
        if (modalLogin) modalLogin.hide();

        if (usuario.cambioContrasena === 0) {
          localStorage.setItem('usuarioTemporal', JSON.stringify(usuario));

          const modalNueva = new bootstrap.Modal(
            document.getElementById('modalNuevaContrasena')
          );
          modalNueva.show();

          Swal.fire({
            icon: 'info',
            title: 'Cambio de contraseña requerido',
            text: 'Por seguridad, debe actualizar su contraseña antes de continuar.',
            confirmButtonText: 'Aceptar',
          });
        } else {
          localStorage.setItem('usuario', JSON.stringify(usuario));

          Swal.fire({
            icon: 'success',
            title: `Bienvenido, ${usuario.persona?.nombre || 'Usuario'}`,
            showConfirmButton: false,
            timer: 1500,
          }).then(() => {
            window.location.reload();
          });
        }
      },
      error: (err) => {
        console.error(' Error al iniciar sesión:', err);
        this.error = 'Correo o contraseña incorrectos.';
        Swal.fire({
          icon: 'error',
          title: 'Error de inicio de sesión',
          text: 'Correo o contraseña incorrectos.',
        });
      },
    });
  }
}
