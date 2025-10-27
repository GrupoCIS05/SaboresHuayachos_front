export interface Producto {
  idProducto: number;
  nombre: string;
  descripcion?: string;
  precioUnitario: number;
  descuento?: number;
  imagenUrl?: string;
  categoriaId?: number;
}
