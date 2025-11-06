import React from 'react';
import { Search } from 'lucide-react';

export default function FiltrosLibros({
  busqueda,
  setBusqueda,
  filtroCategoria,
  setFiltroCategoria,
  filtroAutor,
  setFiltroAutor,
  categorias,
  autores
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Search className="w-4 h-4 inline mr-1" />
          Buscar libro
        </label>
        <input
          type="text"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar por título o autor..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Filtrar por Categoría</label>
        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="">Todas las categorías</option>
          {categorias.map(cat => (
            <option key={cat.id_categoria} value={cat.id_categoria}>{cat.nombre}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Filtrar por Autor</label>
        <select
          value={filtroAutor}
          onChange={(e) => setFiltroAutor(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="">Todos los autores</option>
          {autores.map(autor => (
            <option key={autor.id_autor} value={autor.id_autor}>{autor.nombre}</option>
          ))}
        </select>
      </div>
    </div>
  );
}