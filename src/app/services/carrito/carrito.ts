import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';


export interface Producto {
  idProducto: number;
  nombre: string;
  descripcion?: string;
  precioUnitario: number;
  descuento?: number;
  imagenUrl?: string;
  categoriaId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private carrito: { producto: Producto; cantidad: number }[] = [];


  private carritoCantidadSubject = new BehaviorSubject<number>(0);
  carritoCantidad$ = this.carritoCantidadSubject.asObservable();

  constructor() {
    const data = localStorage.getItem('carrito');
    if (data) {
      this.carrito = JSON.parse(data);
      this.actualizarCantidad(); 
    }
  }

  private guardar(): void {
    localStorage.setItem('carrito', JSON.stringify(this.carrito));
    this.actualizarCantidad();
  }

  private actualizarCantidad(): void {
    const totalItems = this.carrito.reduce((total, item) => total + item.cantidad, 0);
    this.carritoCantidadSubject.next(totalItems);
  }

  obtenerCarrito(): { producto: Producto; cantidad: number }[] {
    return this.carrito;
  }

  agregarProducto(producto: Producto): void {
    const existente = this.carrito.find(p => p.producto.idProducto === producto.idProducto);
    if (existente) {
      existente.cantidad++;
    } else {
      this.carrito.push({ producto, cantidad: 1 });
    }
    this.guardar();
  }

  eliminarProducto(id: number): void {
    this.carrito = this.carrito.filter(p => p.producto.idProducto !== id);
    this.guardar();
  }

  cambiarCantidad(id: number, op: 'sumar' | 'restar'): void {
    const item = this.carrito.find(p => p.producto.idProducto === id);
    if (item) {
      if (op === 'sumar') item.cantidad++;
      else if (item.cantidad > 1) item.cantidad--;
      this.guardar();
    }
  }

  vaciarCarrito(): void {
    this.carrito = [];
    this.guardar();
  }

  obtenerTotal(): number {
    return this.carrito.reduce(
      (total, item) => total + this.calcularPrecioFinal(item.producto) * item.cantidad,
      0
    );
  }

  private calcularPrecioFinal(producto: Producto): number {
    return producto.descuento
      ? producto.precioUnitario * (1 - producto.descuento / 100)
      : producto.precioUnitario;
  }
}
