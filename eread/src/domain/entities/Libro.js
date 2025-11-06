export class Libro {
  constructor(data) {
    this.id_libro = data.id_libro || 0;
    this.titulo = data.titulo || '';
    this.id_autor = data.id_autor || 0;
    this.autor = data.autor || null;
    this.id_categoria = data.id_categoria || 0;
    this.categoria = data.categoria || null;
    this.fecha_publicacion = data.fecha_publicacion || '';
    this.disponible = data.disponible ?? true;
  }
}