import { Categoria } from '../../domain/entities/Categoria';

export class CategoriasRepository {
  constructor(apiClient) {
    this.api = apiClient;
  }

  async obtenerTodos() {
    const data = await this.api.get('/Categorias');
    return data.map(item => new Categoria(item));
  }

  async crear(categoria) {
    return await this.api.post('/Categorias', categoria);
  }

  async eliminar(id) {
    return await this.api.delete(`/Categorias/${id}`);
  }
}