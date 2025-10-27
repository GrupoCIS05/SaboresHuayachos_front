import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../../../services/auth/auth';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-checkout-resumen',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './checkout-resumen.html',
  styleUrls: ['./checkout-resumen.css'],
})
export class CheckoutResumenComponent implements OnInit {
  pedidoId: number | null = null;
  pedido: any = null;
  productos: any[] = [];
  pagos: any[] = [];
  comprobante: any = null;
  cargando: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.pedidoId = Number(this.route.snapshot.paramMap.get('id'));
    if (!this.pedidoId) {
      Swal.fire('Error', 'ID de pedido no proporcionado.', 'error');
      this.router.navigate(['/']);
      return;
    }

    this.cargarResumenPedido(this.pedidoId);
  }

  cargarResumenPedido(id: number): void {
    this.cargando = true;
    this.http.get(`http://localhost:8080/api/pedidos/${id}/resumen`).subscribe({
      next: (data: any) => {
        this.pedido = data.pedido;
        this.productos = data.productos || [];
        this.pagos = data.pagos || [];
        this.comprobante = data.comprobante || null;
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        Swal.fire('Error', 'No se pudo cargar el resumen del pedido.', 'error');
        this.router.navigate(['/']);
      },
    });
  }

  volverInicio(): void {
    this.router.navigate(['/']);
  }
}
