import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Articulo {
  id: number;
  titulo: string;
  categoria: string;
  resumen: string;
  contenido: string;
  imagen: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css']
})
export class BlogComponent {
  buscar: string = '';
  categoria: string = 'todas';

  articulos: Articulo[] = [
    {
      id: 1,
      titulo: 'Recetas saludables para el día a día',
      categoria: 'recetas',
      resumen: 'Ideas deliciosas y nutritivas para tus almuerzos y cenas.',
      contenido:
        'Descubre cómo preparar platos rápidos, balanceados y llenos de sabor con ingredientes naturales...',
      imagen: 'assets/img/articulo1.png'
    },
    {
      id: 2,
      titulo: 'Consejos para una mejor hidratación',
      categoria: 'hábitos',
      resumen: 'La hidratación es clave para tu bienestar. Aprende cómo mantenerte fresco y saludable.',
      contenido:
        'El agua representa más del 60% del cuerpo humano. Aquí te mostramos las mejores formas de hidratarte...',
      imagen: 'assets/img/articulo1.png'
    },
    {
      id: 3,
      titulo: 'Nutrientes esenciales para tu salud',
      categoria: 'nutrición',
      resumen: 'Conoce los principales nutrientes y cómo incluirlos en tu dieta diaria.',
      contenido:
        'Vitaminas, minerales y proteínas son fundamentales para el buen funcionamiento del cuerpo...',
      imagen: 'assets/img/articulo1.png'
    }
  ];

  get articulosFiltrados(): Articulo[] {
    return this.articulos.filter(a => {
      const coincideBusqueda = a.titulo.toLowerCase().includes(this.buscar.toLowerCase());
      const coincideCategoria = this.categoria === 'todas' || a.categoria === this.categoria;
      return coincideBusqueda && coincideCategoria;
    });
  }
}

