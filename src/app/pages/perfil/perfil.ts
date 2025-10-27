import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth';
import { ComprobanteModalComponent } from '../../components/modals/comprobante-modal/comprobante-modal';

import Swal from 'sweetalert2';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './perfil.html',
  styleUrls: ['./perfil.css'],
})
export class PerfilComponent implements OnInit {
  usuario: any = null;
  pedidos: any[] = [];
  entregas: any[] = [];
  entregasFiltradas: any[] = [];

  tabActiva: string = 'datos';
  buscadorCliente: string = '';
  filtroEstado: string = '';

  actualClave: string = '';
  nuevaClave: string = '';
  confirmarClave: string = '';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = localStorage.getItem('usuario');
    if (user) this.usuario = JSON.parse(user);

    this.route.queryParams.subscribe((params) => {
      if (params['tab']) {
        this.tabActiva = params['tab'];
      }

      this.cargarDatosPorTab();
    });
  }

  guardarCambios(): void {
    this.authService.actualizarUsuario(this.usuario.personaId, this.usuario).subscribe({
      next: () => Swal.fire('Éxito', 'Datos actualizados correctamente', 'success'),
      error: () => Swal.fire('Error', 'No se pudo actualizar los datos', 'error'),
    });
  }

  cambiarClave(): void {
    if (this.nuevaClave !== this.confirmarClave) {
      Swal.fire('Atención', 'Las contraseñas no coinciden', 'warning');
      return;
    }

    this.authService
      .cambiarClave(this.usuario.personaId, this.actualClave, this.nuevaClave)
      .subscribe({
        next: () => Swal.fire('Éxito', 'Contraseña cambiada correctamente', 'success'),
        error: (err) =>
          Swal.fire('Error', err.error.mensaje || 'No se pudo cambiar la contraseña', 'error'),
      });
  }

  private cargarDatosPorTab(): void {
    if (!this.usuario) return;

    if (this.usuario.rol === 'Cliente' && this.tabActiva === 'pedidos') {
      this.cargarPedidos();
    } else if (this.usuario.rol === 'Repartidor' && this.tabActiva === 'entregas') {
      this.cargarEntregas();
    }
  }

  private cargarPedidos(): void {
    this.authService.obtenerPedidos(this.usuario.personaId).subscribe({
      next: (data) => (this.pedidos = data),
      error: () => console.error('Error al cargar pedidos'),
    });
  }

  private cargarEntregas(): void {
    this.authService.obtenerEntregas(this.usuario.personaId).subscribe({
      next: (data) => {
        this.entregas = data;
        this.entregasFiltradas = data;
      },
      error: () => console.error('Error al cargar entregas'),
    });
  }

  filtrarEntregas(): void {
    this.entregasFiltradas = this.entregas.filter((e) => {
      const coincideCliente = this.buscadorCliente
        ? e.clienteNombre?.toLowerCase().includes(this.buscadorCliente.toLowerCase())
        : true;
      const coincideEstado = this.filtroEstado ? e.estadoEntrega == this.filtroEstado : true;
      return coincideCliente && coincideEstado;
    });
  }

  estadoEntregaTexto(codigo: number): string {
    switch (codigo) {
      case 1:
        return 'Asignado';
      case 2:
        return 'En camino';
      case 3:
        return 'Entregado';
      case 4:
        return 'No entregado';
      default:
        return 'Desconocido';
    }
  }

  cambiarTab(tab: string): void {
    this.tabActiva = tab;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });

    this.cargarDatosPorTab();
  }

  getBadgeEntrega(estado: number): string {
    switch (estado) {
      case 1:
        return 'bg-secondary';
      case 2:
        return 'bg-warning text-dark';
      case 3:
        return 'bg-success';
      case 4:
        return 'bg-danger';
      default:
        return 'bg-dark';
    }
  }

  getBadgePago(estado: string): string {
    switch (estado) {
      case 'Pagado':
        return 'bg-success';
      case 'Pendiente':
        return 'bg-warning text-dark';
      case 'Anulado':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  getBotonesAcciones(entrega: any): string {
    const id = entrega.pedidoId;
    switch (entrega.estadoEntrega) {
      case 1:
        return `<button class="btn btn-outline-primary btn-sm" (click)="cambiarEstado(${id}, 2)">
                <i class='bi bi-truck'></i> En camino
              </button>`;
      case 2:
        return `
        <button class="btn btn-outline-success btn-sm me-1" (click)="cambiarEstado(${id}, 3)">
          <i class='bi bi-check-circle'></i> Entregado
        </button>
        <button class="btn btn-outline-danger btn-sm" (click)="abrirNoEntregado(${id})">
          <i class='bi bi-x-circle'></i> No entregado
        </button>`;
      default:
        return `<span class="text-muted">Sin acciones</span>`;
    }
  }

  cambiarEstado(pedidoId: number, nuevoEstado: number) {
    this.authService.cambiarEstadoEntrega(pedidoId, nuevoEstado).subscribe({
      next: () => {
        Swal.fire('Éxito', 'Estado de entrega actualizado', 'success');
        this.cargarEntregas();
      },
      error: () => Swal.fire('Error', 'No se pudo actualizar el estado', 'error'),
    });
  }

  abrirDetalle(entrega: any) {
    Swal.fire({
      title: `Detalle del pedido #${entrega.pedidoId}`,
      html: `
      <p><b>Cliente:</b> ${entrega.clienteNombre}</p>
      <p><b>Dirección:</b> ${entrega.direccionEntrega}</p>
      <p><b>Estado actual:</b> ${this.estadoEntregaTexto(entrega.estadoEntrega)}</p>
      <p><b>Fecha:</b> ${new Date(entrega.fechaAsignacion).toLocaleString()}</p>
    `,
      icon: 'info',
      confirmButtonText: 'Cerrar',
    });
  }

  abrirNoEntregado(pedidoId: number) {
    Swal.fire({
      title: '¿Marcar como no entregado?',
      text: 'Confirma que el pedido no pudo ser entregado.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, marcar',
    }).then((res) => {
      if (res.isConfirmed) {
        this.cambiarEstado(pedidoId, 4);
      }
    });
  }

  busquedaPedido: string = '';
  filtroPago: string = '';
  paginaActual: number = 1;
  filasPorPagina: number = 6;
  pedidosFiltrados: any[] = [];
  pedidosFiltradosPaginados: any[] = [];
  totalPaginas: number = 0;

  filtrarPedidos(): any[] {
    const texto = this.busquedaPedido.toLowerCase();
    const estado = this.filtroPago.toLowerCase();

    return this.pedidos.filter((p: any) => {
      const coincideTexto =
        p.idPedido.toString().includes(texto) ||
        (p.fechaPedido && p.fechaPedido.toLowerCase().includes(texto));
      const coincidePago = estado === '' || p.estadoPago.toLowerCase() === estado;
      return coincideTexto && coincidePago;
    });
  }

  actualizarPedidos(): void {
    this.pedidosFiltrados = this.filtrarPedidos();
    this.totalPaginas = Math.ceil(this.pedidosFiltrados.length / this.filasPorPagina);
    this.cambiarPagina(1);
  }

  cambiarPagina(pagina: number): void {
    this.paginaActual = pagina;
    const inicio = (pagina - 1) * this.filasPorPagina;
    const fin = inicio + this.filasPorPagina;
    this.pedidosFiltradosPaginados = this.pedidosFiltrados.slice(inicio, fin);
  }

  getBadge(estado: string): string {
    switch (estado) {
      case 'Pagado':
        return 'bg-success';
      case 'Pendiente':
        return 'bg-warning text-dark';
      case 'Anulado':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  abrirModalDetalle(pedidoId: number): void {
    const modal = document.createElement('div');
    const comp = document.createElement('app-detalle-pedido-modal');
    comp.setAttribute('pedidoId', pedidoId.toString());
    modal.appendChild(comp);
    document.body.appendChild(modal);
  }

  abrirModalPago(pedido: any): void {
    // Crear dinámicamente el modal
    const modalContainer = document.createElement('div');
    modalContainer.classList.add('modal-backdrop-custom');
    modalContainer.style.backgroundColor = 'rgba(0,0,0,0.4)';
    modalContainer.style.zIndex = '1050';

    const modalElement = document.createElement('app-comprobante-modal');
    modalElement.setAttribute('pedidoId', pedido.idPedido.toString());
    modalContainer.appendChild(modalElement);

    document.body.appendChild(modalContainer);

    // Cierre del modal al hacer clic en el fondo
    modalContainer.addEventListener('click', (e) => {
      if (e.target === modalContainer) {
        modalContainer.remove();
      }
    });
  }
}
