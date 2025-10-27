import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth/auth';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-checkout-pago',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout-pago.html',
  styleUrls: ['./checkout-pago.css'],
})
export class CheckoutPagoComponent implements OnInit {
  usuario: any = null;
  resumenPedido: any = null;
  metodosPago: any[] = [];
  pagos: { [key: string]: number } = {};
  referencias: { [key: string]: string } = {};
  tipoComprobante: string = '';
  totalPedido: number = 0;

  constructor(
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const user = localStorage.getItem('usuario');
    const resumen = localStorage.getItem('resumenPedido');

    if (!user || !resumen) {
      Swal.fire('Atención', 'Faltan datos del pedido. Reinicia el proceso.', 'warning');
      this.router.navigate(['/checkout/direccion']);
      return;
    }

    this.usuario = JSON.parse(user);
    this.resumenPedido = JSON.parse(resumen);
    this.totalPedido = this.resumenPedido.total;

    this.cargarMetodosPago();
  }

  cargarMetodosPago(): void {
    this.http.get<any[]>('http://localhost:8080/api/metodos-pago/activos').subscribe({
      next: (data) => (this.metodosPago = data),
      error: () => Swal.fire('Error', 'No se pudieron cargar los métodos de pago.', 'error'),
    });
  }

  validarTotal(): boolean {
    const suma = Object.values(this.pagos).reduce((a, b) => a + (b || 0), 0);
    if (suma.toFixed(2) !== this.totalPedido.toFixed(2)) {
      Swal.fire({
        icon: 'error',
        title: 'Error en el total',
        text: `La suma de los pagos (S/ ${suma.toFixed(
          2
        )}) debe ser igual al total del pedido (S/ ${this.totalPedido.toFixed(2)}).`,
      });
      return false;
    }
    return true;
  }

  confirmarPedido(): void {
    if (!this.tipoComprobante) {
      Swal.fire('Atención', 'Debe seleccionar un tipo de comprobante.', 'warning');
      return;
    }
    if (!this.validarTotal()) return;

    const direccionEntrega = JSON.parse(localStorage.getItem('direccionEntrega') || '{}');
    const carrito = JSON.parse(localStorage.getItem('carrito') || '[]');

    const pedidoData = {
      usuarioId: this.usuario.idUsuario,
      tipoComprobante: this.tipoComprobante,
      subtotal: this.resumenPedido.subtotal,
      igv: this.resumenPedido.igv,
      total: this.resumenPedido.total,
      direccionEntrega:
        direccionEntrega.modificarDireccion === '1'
          ? direccionEntrega.nuevaDireccion
          : this.usuario.persona?.direccion,
      telefono:
        direccionEntrega.modificarDireccion === '1'
          ? direccionEntrega.nuevoTelefono
          : this.usuario.persona?.telefono,
      sucursalId: direccionEntrega.sucursalId || this.usuario.sucursal?.idSucursal,
      pagos: Object.entries(this.pagos)
        .filter(([_, monto]) => monto > 0)
        .map(([metodoId, monto]) => ({
          metodoPagoId: metodoId,
          montoPagado: monto,
          referencia: this.referencias[metodoId] || '',
        })),
      detalles: carrito.map((item: any) => ({
        productoId: item.idProducto,
        cantidad: item.cantidad,
        precioUnitario: item.precio,
        descuento: item.descuento || 0,
      })),
    };

    this.http.post('http://localhost:8080/api/pedidos/confirmar', pedidoData).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Pedido confirmado',
          text: 'Tu pedido ha sido registrado correctamente.',
          showConfirmButton: false,
          timer: 2000,
        }).then(() => {
          localStorage.removeItem('carrito');
          localStorage.removeItem('resumenPedido');
          localStorage.removeItem('direccionEntrega');
          this.router.navigate(['/perfil']);
        });
      },
      error: () => Swal.fire('Error', 'No se pudo registrar el pedido.', 'error'),
    });
  }
}
