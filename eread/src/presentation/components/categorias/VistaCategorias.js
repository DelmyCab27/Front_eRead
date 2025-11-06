import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import FormularioCategoria from './FormularioCategoria';
import TarjetaCategoria from './TarjetaCategoria';

export default function VistaCategorias({ categorias, facade, onActualizar }) {
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({ nombre: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nombre) {
      alert('Por favor ingrese el nombre de la categoría');
      return;
    }

    try {
      await facade.registrarCategoria({ id_categoria: 0, nombre: formData.nombre });
      setFormData({ nombre: '' });
      setMostrarForm(false);
      onActualizar();
      alert('Categoría registrada exitosamente');
    } catch (error) {
      alert('Error al registrar categoría: ' + error.message);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta categoría?')) {
      try {
        await facade.eliminarCategoria(id);
        onActualizar();
        alert('Categoría eliminada exitosamente');
      } catch (error) {
        alert('Error al eliminar categoría: ' + error.message);
      }
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Gestión de Categorías</h2>
          <button
            onClick={() => setMostrarForm(!mostrarForm)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition"
          >
            <Plus className="w-5 h-5" />
            <span>Nueva Categoría</span>
          </button>
        </div>

        {mostrarForm && (
          <FormularioCategoria
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleSubmit}
            onCancel={() => setMostrarForm(false)}
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categorias.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No hay categorías registradas
          </div>
        ) : (
          categorias.map(categoria => (
            <TarjetaCategoria
              key={categoria.id_categoria}
              categoria={categoria}
              onEliminar={handleEliminar}
            />
          ))
        )}
      </div>
    </div>
  );
}