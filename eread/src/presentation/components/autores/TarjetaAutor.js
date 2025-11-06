import React from 'react';
import { Trash2 } from 'lucide-react';

export default function TarjetaAutor({ autor, onEliminar }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800">{autor.nombre}</h3>
          <p className="text-sm text-gray-600">Nacionalidad: {autor.nacionalidad}</p>
          <p className="text-xs text-gray-400 mt-1">ID: {autor.id_autor}</p>
        </div>
        <button
          onClick={() => onEliminar(autor.id_autor)}
          className="text-red-600 hover:text-red-800 transition"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}