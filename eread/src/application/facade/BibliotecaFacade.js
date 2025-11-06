import { ApiClient } from '../../infrastructure/api/ApiClient';
import { LibrosRepository } from '../repositories/LibrosRepository';
import { AutoresRepository } from '../repositories/AutoresRepository';
import { CategoriasRepository } from '../repositories/CategoriasRepository';

/**
 * PATRÓN FACADE
 * Simplifica el acceso a las operaciones complejas del sistema
 * Proporciona una interfaz unificada para gestionar libros, autores y categorías
 */
export class BibliotecaFacade {
  constructor() {
    const apiClient = new ApiClient();
    this.librosRepo = new LibrosRepository(apiClient);
    this.autoresRepo = new AutoresRepository(apiClient);
    this.categoriasRepo = new CategoriasRepository(apiClient);
  }

  // ============================================
  // OPERACIONES DE LIBROS
  // ============================================
  async obtenerLibros() {
    return await this.librosRepo.obtenerTodos();
  }

  async registrarLibro(libroData) {
    return await this.librosRepo.crear(libroData);
  }

  async eliminarLibro(id) {
    return await this.librosRepo.eliminar(id);
  }

  // ============================================
  // OPERACIONES DE AUTORES
  // ============================================
  async obtenerAutores() {
    return await this.autoresRepo.obtenerTodos();
  }

  async registrarAutor(autorData) {
    return await this.autoresRepo.crear(autorData);
  }

  async eliminarAutor(id) {
    return await this.autoresRepo.eliminar(id);
  }

  // ============================================
  // OPERACIONES DE CATEGORÍAS
  // ============================================
  async obtenerCategorias() {
    return await this.categoriasRepo.obtenerTodos();
  }

  async registrarCategoria(categoriaData) {
    return await this.categoriasRepo.crear(categoriaData);
  }

  async eliminarCategoria(id) {
    return await this.categoriasRepo.eliminar(id);
  }

  // ============================================
  // OPERACIONES DE FILTRADO
  // ============================================
  filtrarLibrosPorCategoria(libros, categoriaId) {
    return libros.filter(libro => libro.id_categoria === parseInt(categoriaId));
  }

  filtrarLibrosPorAutor(libros, autorId) {
    return libros.filter(libro => libro.id_autor === parseInt(autorId));
  }

  buscarLibros(libros, termino) {
    const term = termino.toLowerCase();
    return libros.filter(libro => 
      libro.titulo.toLowerCase().includes(term) ||
      libro.autor?.nombre.toLowerCase().includes(term)
    );
  }
}