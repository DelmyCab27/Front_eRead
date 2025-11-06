export class Categoria {
  constructor(data) {
    this.id_categoria = data.id_categoria || 0;
    this.nombre = data.nombre || '';
  }
}