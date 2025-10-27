import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-comprobante-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './comprobante-modal.html',
})
export class ComprobanteModalComponent implements OnInit {
  @Input() pedidoId!: number;
  comprobante: any = null;
  pagos: any[] = [];
  pedido: any = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    if (this.pedidoId) {
      this.cargarComprobante();
    }
  }

  cargarComprobante(): void {
    this.authService.obtenerComprobantePorPedido(this.pedidoId).subscribe({
      next: (data) => {
        this.comprobante = data.comprobante;
        this.pagos = data.pagos;
        this.pedido = data.pedido;
      },
      error: () => Swal.fire('Error', 'No se pudo cargar el comprobante', 'error'),
    });
  }

  actualizarEstadoPago(pagoId: number, event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const estado = selectElement.value;

    this.authService.actualizarEstadoPago(pagoId, estado).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Estado de pago actualizado', 'success');
        this.cargarComprobante();
      },
      error: () => Swal.fire('Error', 'No se pudo actualizar el estado del pago', 'error'),
    });
  }

  generarComprobante(): void {
    this.authService.generarComprobante(this.pedidoId).subscribe({
      next: (data) => {
        Swal.fire('Éxito', 'Comprobante generado correctamente', 'success');
        this.comprobante = data;
      },
      error: () => Swal.fire('Error', 'No se pudo generar el comprobante', 'error'),
    });
  }

  anularComprobante(): void {
    Swal.fire({
      title: '¿Anular comprobante?',
      text: 'Esta acción no se puede deshacer',
      icon: 'warning',
      input: 'text',
      inputPlaceholder: 'Motivo de anulación (opcional)',
      showCancelButton: true,
      confirmButtonText: 'Sí, anular',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        this.authService.anularComprobante(this.pedidoId, result.value).subscribe({
          next: () => {
            Swal.fire('Anulado', 'Comprobante anulado correctamente', 'success');
            this.cargarComprobante();
          },
        });
      }
    });
  }
}
