import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarritoService, Producto } from '../../services/carrito/carrito';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.html'
})
export class CarritoComponent implements OnInit {
  carrito: { producto: Producto; cantidad: number }[] = [];
  total = 0;

 constructor(private carritoService: CarritoService, private router: Router) {}

irAProductos(): void {
  this.router.navigate(['/productos']);
}

  ngOnInit(): void {
    this.cargarCarrito();
  }

  /**  Cargar los productos del carrito */
  cargarCarrito(): void {
    this.carrito = this.carritoService.obtenerCarrito();
    this.actualizarTotal();
  }

  /**  Calcular total general */
  actualizarTotal(): void {
    this.total = this.carritoService.obtenerTotal();
  }

  /** Cambiar cantidad */
  cambiarCantidad(id: number, op: 'sumar' | 'restar'): void {
    this.carritoService.cambiarCantidad(id, op);
    this.cargarCarrito();
  }

  /**  Eliminar producto del carrito */
  eliminar(id: number): void {
    Swal.fire({
      title: '¿Eliminar producto?',
      text: 'Este producto será quitado del carrito.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        this.carritoService.eliminarProducto(id);
        this.cargarCarrito();
        Swal.fire('Eliminado', 'Producto eliminado correctamente.', 'success');
      }
    });
  }

  /**  Vaciar carrito completo */
  vaciar(): void {
    if (this.carrito.length === 0) {
      Swal.fire('Tu carrito ya está vacío', '', 'info');
      return;
    }

    Swal.fire({
      title: '¿Vaciar carrito?',
      text: 'Se eliminarán todos los productos.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, vaciar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        this.carritoService.vaciarCarrito();
        this.cargarCarrito();
        Swal.fire('Carrito vacío', 'Has vaciado tu carrito con éxito.', 'success');
      }
    });
  }

  /**  Finalizar compra */
  finalizarCompra(): void {
    if (this.carrito.length === 0) {
      Swal.fire('Tu carrito está vacío', 'Agrega productos antes de continuar.', 'info');
      return;
    }

    Swal.fire({
      title: '¿Finalizar compra?',
      text: 'Se procederá a registrar el pedido en el sistema.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sí, continuar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        //  Aquí se conectará al backend (Spring Boot)
        // Ejemplo:
        // this.pedidoService.registrarPedido(this.carrito).subscribe(...)

        Swal.fire({
          icon: 'success',
          title: 'Compra realizada',
          text: 'Tu pedido ha sido registrado con éxito.'
        });

        this.carritoService.vaciarCarrito();
        this.cargarCarrito();
      }
    });
  }
}
