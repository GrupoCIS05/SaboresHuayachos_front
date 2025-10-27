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

  ngOnInit(): void {
    this.cargarCarrito();
  }


  cargarCarrito(): void {
    this.carrito = this.carritoService.obtenerCarrito();
    this.actualizarTotal();
  }

 
  actualizarTotal(): void {
    this.total = this.carritoService.obtenerTotal();
  }


  cambiarCantidad(id: number, op: 'sumar' | 'restar'): void {
    this.carritoService.cambiarCantidad(id, op);
    this.cargarCarrito();
  }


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


  irAProductos(): void {
    this.router.navigate(['/productos']);
  }

 
  finalizarCompra(): void {
    if (this.carrito.length === 0) {
      Swal.fire('Tu carrito está vacío', 'Agrega productos antes de continuar.', 'info');
      return;
    }

    const usuario = localStorage.getItem('usuario');

    
    if (!usuario) {
      Swal.fire({
        title: 'Inicia sesión',
        text: 'Debes iniciar sesión para continuar con tu compra.',
        icon: 'info',
        showCancelButton: true,
        confirmButtonText: 'Iniciar sesión',
        cancelButtonText: 'Cancelar'
      }).then(result => {
        if (result.isConfirmed) {
          this.router.navigate(['/login']); 
        }
      });
      return;
    }

   
    localStorage.setItem('carrito', JSON.stringify(
      this.carrito.map(item => ({
        idProducto: item.producto.idProducto,
        nombre: item.producto.nombre,
        precio: item.producto.precioUnitario,
        descuento: item.producto.descuento || 0,
        cantidad: item.cantidad,
        imagen: item.producto.imagenUrl
      }))
    ));

    Swal.fire({
      icon: 'question',
      title: '¿Deseas continuar?',
      text: 'Procederás con los datos del pedido.',
      showCancelButton: true,
      confirmButtonText: 'Sí, continuar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        this.router.navigate(['/checkout/direccion']);
      }
    });
  }
}
