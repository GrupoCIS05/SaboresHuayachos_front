import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth/auth';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-detalle-pedido-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalle-pedido-modal.html',
})
export class DetallePedidoModalComponent implements OnInit {
  @Input() pedidoId!: number;
  detalle: any = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    if (this.pedidoId) this.cargarDetalle();
  }

  cargarDetalle(): void {
    this.authService.obtenerDetallePedido(this.pedidoId).subscribe({
      next: (data) => (this.detalle = data),
      error: (err) =>
        Swal.fire('Error', 'No se pudo cargar el detalle del pedido', 'error'),
    });
  }

  getBadge(estado: string): string {
    switch (estado) {
      case 'Entregado': return 'bg-success';
      case 'En camino': return 'bg-warning text-dark';
      case 'Cancelado': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }
}
