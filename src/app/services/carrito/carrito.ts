import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface Producto {
  idProducto: number;
  nombre: string;
  descripcion?: string;
  precioUnitario: number;
  descuento?: number;
  imagenUrl?: string;
  categoriaId?: number;
}

export interface DireccionUsuarioDTO {
  personaId: number;
  direccion: string;
  telefono: string;
  provinciaId?: number;
  sucursalId?: number;
}

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  private apiBase = 'http://localhost:8080/api';

  private carrito: { producto: Producto; cantidad: number }[] = [];
  private carritoCantidadSubject = new BehaviorSubject<number>(0);
  carritoCantidad$ = this.carritoCantidadSubject.asObservable();

  constructor(private http: HttpClient) {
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
    const existente = this.carrito.find((p) => p.producto.idProducto === producto.idProducto);
    if (existente) {
      existente.cantidad++;
    } else {
      this.carrito.push({ producto, cantidad: 1 });
    }
    this.guardar();
  }

  eliminarProducto(id: number): void {
    this.carrito = this.carrito.filter((p) => p.producto.idProducto !== id);
    this.guardar();
  }

  cambiarCantidad(id: number, op: 'sumar' | 'restar'): void {
    const item = this.carrito.find((p) => p.producto.idProducto === id);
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

  /** Obtener datos del usuario desde el backend */
  obtenerUsuario(idUsuario: number): Observable<any> {
    return this.http.get(`${this.apiBase}/usuarios/${idUsuario}`);
  }

  /** Actualizar dirección y teléfono del usuario cliente */
  actualizarDireccionUsuario(data: DireccionUsuarioDTO): Observable<any> {
    return this.http.put(`${this.apiBase}/usuarios/actualizar-direccion`, data);
  }

  /** Guardar temporalmente los datos de entrega  */
  guardarDireccionEntrega(data: any): void {
    localStorage.setItem('direccionEntrega', JSON.stringify(data));
  }

  /** Obtener dirección guardada */
  obtenerDireccionEntrega(): any {
    const data = localStorage.getItem('direccionEntrega');
    return data ? JSON.parse(data) : null;
  }

  /** Limpiar datos de checkout (por ejemplo, al finalizar la compra) */
  limpiarCheckout(): void {
    localStorage.removeItem('direccionEntrega');
  }

  /** Enviar pedido completo al backend */
  registrarPedido(data: any): Observable<any> {
    return this.http.post(`${this.apiBase}/pedidos/registrar`, data);
  }

  /** Obtener resumen del pedido (checkout final) */
  obtenerResumenPedido(idPedido: number): Observable<any> {
    return this.http.get(`${this.apiBase}/pedidos/${idPedido}/resumen`);
  }
}
