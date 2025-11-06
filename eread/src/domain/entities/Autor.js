export class Autor {
  constructor(data) {
    this.id_autor = data.id_autor || 0;
    this.nombre = data.nombre || '';
    this.nacionalidad = data.nacionalidad || '';
  }
}