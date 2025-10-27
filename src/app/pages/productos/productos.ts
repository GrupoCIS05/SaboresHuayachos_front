import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductoService, Producto, Categoria } from '../../services/productos/productos';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CarritoService } from '../../services/carrito/carrito';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class ProductosComponent implements OnInit {
  categorias: Categoria[] = [];
  productos: Producto[] = [];

  categoriaId: number | null = null;
  buscar: string = '';
  pagina: number = 1;
  totalPaginas: number = 0;
  size: number = 8;

  cargando: boolean = false;

  constructor(
    private productoService: ProductoService,
    private carritoService: CarritoService
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarProductos();
  }

  //  Cargar categorías
  cargarCategorias() {
    this.productoService.listarCategorias().subscribe({
      next: (data) => (this.categorias = data),
      error: (err) => console.error('❌ Error cargando categorías', err)
    });
  }

  //  Cargar productos
  cargarProductos() {
    this.cargando = true;
    this.productoService
      .listarProductos(this.categoriaId ?? undefined, this.buscar, this.pagina, this.size)
      .subscribe({
        next: (resp) => {
          this.productos = resp.content || resp;
          this.totalPaginas = resp.totalPages || 1;
          this.cargando = false;
        },
        error: (err) => {
          console.error('❌ Error cargando productos', err);
          this.cargando = false;
        }
      });
  }

  // 🔎 Filtro por categoría
  filtrarPorCategoria(id: number | null) {
    this.categoriaId = id;
    this.pagina = 1;
    this.cargarProductos();
  }

  //  Buscar por nombre
  buscarProducto() {
    this.pagina = 1;
    this.cargarProductos();
  }

  // Cambiar página
  cambiarPagina(nuevaPagina: number) {
    if (nuevaPagina < 1 || nuevaPagina > this.totalPaginas) return;
    this.pagina = nuevaPagina;
    this.cargarProductos();
  }

  // Calcular precio final con descuento
  calcularPrecioFinal(p: Producto): number {
    return p.descuento ? p.precioUnitario * (1 - p.descuento / 100) : p.precioUnitario;
  }

  // Agregar producto al carrito
  agregarAlCarrito(p: Producto): void {
    this.carritoService.agregarProducto(p);
    Swal.fire({
      icon: 'success',
      title: 'Producto agregado',
      text: `${p.nombre} se añadió al carrito.`,
      timer: 1300,
      showConfirmButton: false,
      position: 'bottom-end',
      toast: true
    });
  }
}
