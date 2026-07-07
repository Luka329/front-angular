import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BibliotecaService {
  private urlLibros = 'http://localhost:3001/libros';
  private urlAutores = 'http://localhost:3002/autores';
  private urlPrestamos = 'http://localhost:3003/prestamos';

  constructor(private http: HttpClient) { }

  // --- MÉTODOS PARA LIBROS ---
  obtenerLibros(): Observable<any> { return this.http.get(this.urlLibros); }
  agregarLibro(libro: any): Observable<any> { return this.http.post(this.urlLibros, libro); }
  eliminarLibro(id: number): Observable<any> {
  return this.http.delete(`${this.urlLibros}/${id}`);
}
editarLibro(id: number, libro: any): Observable<any> {
  return this.http.put(`${this.urlLibros}/${id}`, libro);
}

  // --- MÉTODOS PARA AUTORES ---
  obtenerAutores(): Observable<any> { return this.http.get(this.urlAutores); }
  agregarAutor(autor: any): Observable<any> { return this.http.post(this.urlAutores, autor); }
  eliminarAutor(id: number): Observable<any> { return this.http.delete(`${this.urlAutores}/${id}`); }
  editarAutor(id: number, autor: any): Observable<any> {
    return this.http.put(`${this.urlAutores}/${id}`, autor);
  }

  // --- MÉTODOS PARA PRÉSTAMOS ---
obtenerPrestamos(): Observable<any> { return this.http.get(this.urlPrestamos); }
agregarPrestamo(p: any): Observable<any> { return this.http.post(this.urlPrestamos, p); }
eliminarPrestamo(id: number): Observable<any> { return this.http.delete(`${this.urlPrestamos}/${id}`); }
editarPrestamo(id: number, p: any): Observable<any> { return this.http.put(`${this.urlPrestamos}/${id}`, p); }
}