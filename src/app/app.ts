import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LibrosComponent } from './libros/libros.component';
import { AutoresComponent } from './autores/autores.component';
import { PrestamosComponent } from './prestamos/prestamos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, LibrosComponent, AutoresComponent, PrestamosComponent],
  templateUrl: './app.html',
  styleUrls: ['app.css']
})
export class AppComponent {
  vista: string = 'libros'; // La vista por defecto al abrir
  menuOculto: boolean = false;
}