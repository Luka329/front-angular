import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { BibliotecaService } from '../services/biblioteca';
import { HttpClient } from '@angular/common/http'; 

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './libros.component.html'
})
export class LibrosComponent implements OnInit {
  libros: any[] = [];
  autores: any[] = [];
  nuevoLibro: any = { titulo: '', autor_id: null, isbn: '' }; 
  libroEditando: any = null;

  constructor(
    private service: BibliotecaService, 
    private cdr: ChangeDetectorRef,
    private http: HttpClient 
  ) {}

  ngOnInit(): void { 
    this.cargarLibros(); 
    this.cargarAutores();
  }

  cargarLibros() {
    this.service.obtenerLibros().subscribe(data => {
      this.libros = data;
      this.cdr.detectChanges();
    });
  }

  cargarAutores() {
    this.http.get<any[]>('http://localhost:3002/autores').subscribe(data => {
      this.autores = data;
    });
  } 

  registrar() {
    if (!this.nuevoLibro.titulo) { alert("El título es obligatorio"); return; }
    this.service.agregarLibro(this.nuevoLibro).subscribe(() => {
      this.nuevoLibro = { titulo: '', autor_id: null, isbn: '' };
      this.cargarLibros();
    });
  }

  eliminar(id: number) {
    this.service.eliminarLibro(id).subscribe(() => {
      this.cargarLibros();
    });
  }

  prepararEdicion(libro: any) {
    this.libroEditando = { ...libro };
  }

  guardarEdicion() {
    this.service.editarLibro(this.libroEditando.id, this.libroEditando).subscribe(() => {
      this.libroEditando = null;
      this.cargarLibros();
    });
  }

  // Ahora sí, esta función está bien colocada dentro de la clase
  getNombreAutor(id: number): string {
    const autor = this.autores.find(a => a.id == id);
    return autor ? autor.nombre : 'Desconocido';
  }
}