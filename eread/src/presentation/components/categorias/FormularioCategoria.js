import React from 'react';

export default function FormularioCategoria({ formData, setFormData, onSubmit, onCancel }) {
  return (
    <form onSubmit={onSubmit} className="bg-gray-50 p-4 rounded-lg">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Nombre *</label>
        <input
          type="text"
          value={formData.nombre}
          onChange={(e) => setFormData({ nombre: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          placeholder="Ej: Ficción, Ciencia, Historia..."
          required
        />
      </div>
      <div className="mt-4 flex space-x-2">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
          Guardar
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}