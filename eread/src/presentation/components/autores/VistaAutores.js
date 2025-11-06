import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import FormularioAutor from './FormularioAutor';
import TarjetaAutor from './TarjetaAutor';

export default function VistaAutores({ autores, facade, onActualizar }) {
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({ nombre: '', nacionalidad: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre || !formData.nacionalidad) {
      alert('Por favor complete todos los campos');
      return;
    }

    try {
      await facade.registrarAutor({ id_autor: 0, ...formData });
      setFormData({ nombre: '', nacionalidad: '' });
      setMostrarForm(false);
      onActualizar();
      alert('Autor registrado exitosamente');
    } catch (error) {
      alert('Error al registrar autor: ' + error.message);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este autor?')) {
      try {
        await facade.eliminarAutor(id);
        onActualizar();
        alert('Autor eliminado exitosamente');
      } catch (error) {
        alert('Error al eliminar autor: ' + error.message);
      }
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Gestión de Autores</h2>
          <button
            onClick={() => setMostrarForm(!mostrarForm)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition"
          >
            <Plus className="w-5 h-5" />
            <span>Nuevo Autor</span>
          </button>
        </div>

        {mostrarForm && (
          <FormularioAutor
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onCancel={() => setMostrarForm(false)}
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {autores.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No hay autores registrados
          </div>
        ) : (
          autores.map(autor => (
            <TarjetaAutor
              key={autor.id_autor}
              autor={autor}
              onEliminar={handleEliminar}
            />
          ))
        )}
      </div>
    </div>
  );
}