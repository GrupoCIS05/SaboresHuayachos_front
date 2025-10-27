import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Categoria {
  idCategoria: number;
  nombre: string;
  estado: boolean;
}

export interface Producto {
  idProducto: number;
  nombre: string;
  precioUnitario: number;
  descuento?: number;
  descripcion?: string;
  imagenUrl: string;
  categoria: Categoria;
}

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.apiUrl}/categorias/1`);
  }

 listarProductos(categoriaId?: number, buscar: string = '', pagina: number = 1, size: number = 8): Observable<any> {
  let url = `${this.apiUrl}/productos?page=${pagina - 1}&size=${size}`; // 👈 restamos 1
  if (categoriaId) url += `&categoriaId=${categoriaId}`;
  if (buscar) url += `&buscar=${buscar}`;
  return this.http.get<any>(url);
}

}
