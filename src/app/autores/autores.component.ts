import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BibliotecaService } from '../services/biblioteca';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './autores.component.html'
})
export class AutoresComponent implements OnInit {
  autores: any[] = [];
  nuevoAutor: any = { nombre: '', nacionalidad: '' };
  autorEditando: any = null;

  constructor(private service: BibliotecaService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void { this.cargarAutores(); }

  cargarAutores() {
    this.service.obtenerAutores().subscribe(data => {
      this.autores = data;
      this.cdr.detectChanges();
    });
  }

  registrar() {
    this.service.agregarAutor(this.nuevoAutor).subscribe(() => {
      this.nuevoAutor = { nombre: '', nacionalidad: '' };
      this.cargarAutores();
    });
  }

  eliminar(id: number) {
    this.service.eliminarAutor(id).subscribe(() => this.cargarAutores());
  }

  prepararEdicion(autor: any) { this.autorEditando = { ...autor }; }

  guardarEdicion() {
    this.service.editarAutor(this.autorEditando.id, this.autorEditando).subscribe(() => {
      this.autorEditando = null;
      this.cargarAutores();
    });
  }
}