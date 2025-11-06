import { Libro } from '../../domain/entities/Libro';

export class LibrosRepository {
  constructor(apiClient) {
    this.api = apiClient;
  }

  async obtenerTodos() {
    const data = await this.api.get('/Libros');
    return data.map(item => new Libro(item));
  }

  async crear(libro) {
    return await this.api.post('/Libros', libro);
  }

  async eliminar(id) {
    return await this.api.delete(`/Libros/${id}`);
  }
}