import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiBase = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  /**  Login de usuario */
  login(correo: string, contrasena: string): Observable<any> {
    return this.http.post(`${this.apiBase}/auth/login`, { correo, contrasena });
  }

  /**  Solicitud de recuperación de contraseña */
  recuperarContrasena(correo: string): Observable<any> {
    return this.http.post(`${this.apiBase}/auth/recuperar`, { correo });
  }

  /**  Cambio de contraseña desde el enlace de recuperación */
  cambiarContrasena(correo: string, nuevaClave: string): Observable<any> {
    return this.http.post(`${this.apiBase}/auth/cambiar-clave`, { correo, nuevaClave });
  }

  /**  Registro de nuevo cliente */
  registrarCliente(data: any): Observable<any> {
    return this.http.post(`${this.apiBase}/usuarios/registrarCliente`, data);
  }

  /**  Listado de provincias */
  getProvincias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/provincias`);
  }

  /**  Zonas por provincia */
  getZonasPorProvincia(idProvincia: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/zonas/provincia/${idProvincia}`);
  }

  /** Sucursales por zona */
  getSucursalesPorZona(idZona: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/sucursales/zona/${idZona}`);
  }

  /**  Verificar correo existente */
  verificarCorreo(correo: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiBase}/auth/verificar-correo/${correo}`);
  }

  /** Verificar documento existente */
  verificarDocumento(tipo: string, numero: string): Observable<boolean> {
    return this.http.get<boolean>(
      `${this.apiBase}/auth/verificar-documento?tipo=${tipo}&numero=${numero}`
    );
  }

  /**  Obtener datos de usuario */
  obtenerUsuario(id: number): Observable<any> {
    return this.http.get(`${this.apiBase}/usuarios/${id}`);
  }

  /** Actualizar datos del usuario */
  actualizarUsuario(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiBase}/usuarios/${id}`, data);
  }

  /** Cambiar contraseña desde perfil */
  cambiarClave(id: number, actual: string, nueva: string): Observable<any> {
    return this.http.put(`${this.apiBase}/usuarios/${id}/cambiar-clave`, { actual, nueva });
  }

  /** Obtener pedidos del cliente --------------------------------------------------------------------------------*/
  obtenerPedidos(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/usuarios/${id}/pedidos`);
  }

  /**  Obtener entregas del repartidor */
  obtenerEntregas(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiBase}/usuarios/${id}/entregas`);
  }

  /**  Cambiar el estado de una entrega */
  cambiarEstadoEntrega(pedidoId: number, nuevoEstado: number): Observable<any> {
    const url = `${this.apiBase}/entregas/cambiar-estado`;
    const body = { pedidoId, nuevoEstado };
    return this.http.post<any>(url, body);
  }
  obtenerDetallePedido(idPedido: number): Observable<any> {
    return this.http.get(`${this.apiBase}/pedidos/${idPedido}/detalle`);
  }


  // Obtener comprobante y pagos por pedido
  obtenerComprobantePorPedido(pedidoId: number): Observable<any> {
    return this.http.get(`${this.apiBase}/comprobantes/pedido/${pedidoId}`);
  }

  // Actualizar estado del pago
  actualizarEstadoPago(idPago: number, estado: string): Observable<any> {
    return this.http.put(`${this.apiBase}/comprobantes/pago/${idPago}/estado`, { estado });
  }

  // Generar comprobante PDF----------------------------------------
  generarComprobante(pedidoId: number): Observable<any> {
    return this.http.post(`${this.apiBase}/comprobantes/generar/${pedidoId}`, {});
  }

  // Anular comprobante
  anularComprobante(pedidoId: number, observacion?: string): Observable<any> {
    return this.http.post(`${this.apiBase}/comprobantes/anular/${pedidoId}`, { observacion });
  }
}
