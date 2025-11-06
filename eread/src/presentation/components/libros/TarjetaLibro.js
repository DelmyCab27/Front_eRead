import React from 'react';
import { Trash2 } from 'lucide-react';

export default function TarjetaLibro({ libro, onEliminar }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-bold text-gray-800 flex-1">{libro.titulo}</h3>
        <button
          onClick={() => onEliminar(libro.id_libro)}
          className="text-red-600 hover:text-red-800 transition"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      <p className="text-sm text-gray-600">Autor: {libro.autor?.nombre || 'N/A'}</p>
      <p className="text-sm text-gray-600">Categoría: {libro.categoria?.nombre || 'N/A'}</p>
      <p className="text-sm text-gray-600">Año: {libro.fecha_publicacion?.split('T')[0] || 'N/A'}</p>
      <div className="mt-2">
        <span className={`px-2 py-1 rounded-full text-xs ${libro.disponible ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {libro.disponible ? 'Disponible' : 'No disponible'}
        </span>
      </div>
    </div>
  );
}