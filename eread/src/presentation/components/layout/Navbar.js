import React from 'react';
import { Book, Users, Folder, BookOpen } from 'lucide-react';

export default function Navbar({ vista, setVista }) {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-8 h-8 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-800">eRead - Biblioteca Digital</h1>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setVista('libros')}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                vista === 'libros' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Book className="w-5 h-5" />
              <span>Libros</span>
            </button>
            <button
              onClick={() => setVista('autores')}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                vista === 'autores' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Users className="w-5 h-5" />
              <span>Autores</span>
            </button>
            <button
              onClick={() => setVista('categorias')}
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                vista === 'categorias' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Folder className="w-5 h-5" />
              <span>Categorías</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}