import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth';

@Component({
  selector: 'app-recuperar-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recuperar-modal.html'
})
export class RecuperarModalComponent {
  correo = '';
  mensaje = '';
  error = '';

  constructor(private authService: AuthService) {}

  enviarCodigo(): void {
    this.authService.recuperarContrasena(this.correo).subscribe({
      next: () => {
        this.mensaje = 'Se envió un código temporal a tu correo.';
        this.error = '';
      },
      error: () => {
        this.error = 'No se pudo enviar el código.';
        this.mensaje = '';
      }
    });
  }
}
