import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BibliotecaService } from '../services/biblioteca';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prestamos.component.html'
})
export class PrestamosComponent implements OnInit {
  prestamos: any[] = [];
  libros: any[] = []; // Nueva lista para el desplegable
  nuevoPrestamo: any = { libro_id: '', usuario_nombre: '' };
  prestamoEditando: any = null;

  constructor(private service: BibliotecaService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarPrestamos();
    this.cargarLibros(); // Cargamos libros para el select
  }

  cargarPrestamos() {
    this.service.obtenerPrestamos().subscribe(data => {
      this.prestamos = data;
      this.cdr.detectChanges();
    });
  }

  cargarLibros() {
    this.service.obtenerLibros().subscribe(data => {
      this.libros = data; // Guardamos los libros disponibles
    });
  }

  registrar() {
    if (!this.nuevoPrestamo.libro_id || !this.nuevoPrestamo.usuario_nombre) {
      alert("Todos los campos son obligatorios");
      return;
    }
    this.service.agregarPrestamo(this.nuevoPrestamo).subscribe(() => {
      this.nuevoPrestamo = { libro_id: '', usuario_nombre: '' };
      this.cargarPrestamos();
    });
  }

  // ... (métodos eliminar y editar igual que antes)
  eliminar(id: number) {
    this.service.eliminarPrestamo(id).subscribe(() => this.cargarPrestamos());
  }

  prepararEdicion(p: any) { this.prestamoEditando = { ...p }; }

  guardarEdicion() {
    this.service.editarPrestamo(this.prestamoEditando.id, this.prestamoEditando).subscribe(() => {
      this.prestamoEditando = null;
      this.cargarPrestamos();
    });
  }
}