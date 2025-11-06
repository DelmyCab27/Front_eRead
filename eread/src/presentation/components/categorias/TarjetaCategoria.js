import React from 'react';
import { Trash2, Folder } from 'lucide-react';

export default function TarjetaCategoria({ categoria, onEliminar }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition">
      <div className="flex justify-between items-start">
        <div className="flex items-start space-x-3 flex-1">
          <Folder className="w-6 h-6 text-indigo-600 mt-1" />
          <div>
            <h3 className="text-lg font-bold text-gray-800">{categoria.nombre}</h3>
            <p className="text-xs text-gray-400 mt-1">ID: {categoria.id_categoria}</p>
          </div>
        </div>
        <button
          onClick={() => onEliminar(categoria.id_categoria)}
          className="text-red-600 hover:text-red-800 transition"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}