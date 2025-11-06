import { Autor } from '../../domain/entities/Autor';

export class AutoresRepository {
  constructor(apiClient) {
    this.api = apiClient;
  }

  async obtenerTodos() {
    const data = await this.api.get('/Autores');
    return data.map(item => new Autor(item));
  }

  async crear(autor) {
    return await this.api.post('/Autores', autor);
  }

  async eliminar(id) {
    return await this.api.delete(`/Autores/${id}`);
  }
}