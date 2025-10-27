import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-checkout-revision',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkout-revision.html',
  styleUrls: ['./checkout-revision.css'],
})
export class CheckoutRevisionComponent implements OnInit {
  usuario: any = null;
  direccionEntrega: any = null;
  carrito: any[] = [];
  subtotal: number = 0;
  igv: number = 0;
  total: number = 0;
  igvAplica: boolean = true; 

  constructor(private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('usuario');
    const direccion = localStorage.getItem('direccionEntrega');
    const carritoData = localStorage.getItem('carrito');

    if (!user || !direccion || !carritoData) {
      Swal.fire('Atención', 'Faltan datos para continuar con la compra.', 'warning');
      this.router.navigate(['/checkout/direccion']);
      return;
    }

    this.usuario = JSON.parse(user);
    this.direccionEntrega = JSON.parse(direccion);
    this.carrito = JSON.parse(carritoData);

    this.calcularTotales();
  }

  calcularTotales(): void {
    this.subtotal = this.carrito.reduce((sum, item) => {
      const precio = item.descuento ? item.precio * (1 - item.descuento / 100) : item.precio;
      return sum + precio * item.cantidad;
    }, 0);

    this.igv = this.igvAplica ? this.subtotal * 0.18 : 0;
    this.total = this.subtotal + this.igv;
  }

  continuarAlPago(): void {
    const resumen = {
      subtotal: this.subtotal,
      igv: this.igv,
      total: this.total,
    };

    localStorage.setItem('resumenPedido', JSON.stringify(resumen));

    Swal.fire({
      icon: 'success',
      title: 'Revisión completada',
      text: 'Ahora continúa con el pago de tu pedido.',
      showConfirmButton: false,
      timer: 1500,
    }).then(() => this.router.navigate(['/checkout/pago']));
  }
}
