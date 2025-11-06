import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import FiltrosLibros from './FiltrosLibros';
import FormularioLibro from './FormularioLibro';
import TarjetaLibro from './TarjetaLibro';

export default function VistaLibros({
  libros,
  autores,
  categorias,
  facade,
  onActualizar,
  filtroCategoria,
  setFiltroCategoria,
  filtroAutor,
  setFiltroAutor,
  busqueda,
  setBusqueda
}) {
  const [mostrarForm, setMostrarForm] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    id_autor: '',
    id_categoria: '',
    fecha_publicacion: '',
    disponible: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.titulo || !formData.id_autor || !formData.id_categoria || !formData.fecha_publicacion) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    try {
      const autor = autores.find(a => a.id_autor === parseInt(formData.id_autor));
      const categoria = categorias.find(c => c.id_categoria === parseInt(formData.id_categoria));
      
      await facade.registrarLibro({
        id_libro: 0,
        titulo: formData.titulo,
        id_autor: parseInt(formData.id_autor),
        autor: autor ? { id_autor: autor.id_autor, nombre: autor.nombre, nacionalidad: autor.nacionalidad } : null,
        id_categoria: parseInt(formData.id_categoria),
        categoria: categoria ? { id_categoria: categoria.id_categoria, nombre: categoria.nombre } : null,
        fecha_publicacion: formData.fecha_publicacion,
        disponible: formData.disponible,
      });
      
      setFormData({ titulo: '', id_autor: '', id_categoria: '', fecha_publicacion: '', disponible: true });
      setMostrarForm(false);
      onActualizar();
      alert('Libro registrado exitosamente');
    } catch (error) {
      alert('Error al registrar libro: ' + error.message);
    }
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este libro?')) {
      try {
        await facade.eliminarLibro(id);
        onActualizar();
        alert('Libro eliminado exitosamente');
      } catch (error) {
        alert('Error al eliminar libro: ' + error.message);
      }
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Gestión de Libros</h2>
          <button
            onClick={() => setMostrarForm(!mostrarForm)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-indigo-700 transition"
          >
            <Plus className="w-5 h-5" />
            <span>Nuevo Libro</span>
          </button>
        </div>

        <FiltrosLibros
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          filtroCategoria={filtroCategoria}
          setFiltroCategoria={setFiltroCategoria}
          filtroAutor={filtroAutor}
          setFiltroAutor={setFiltroAutor}
          categorias={categorias}
          autores={autores}
        />

        {mostrarForm && (
          <FormularioLibro
            formData={formData}
            setFormData={setFormData}
            autores={autores}
            categorias={categorias}
            onSubmit={handleSubmit}
            onCancel={() => setMostrarForm(false)}
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {libros.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No se encontraron libros
          </div>
        ) : (
          libros.map(libro => (
            <TarjetaLibro
              key={libro.id_libro}
              libro={libro}
              onEliminar={handleEliminar}
            />
          ))
        )}
      </div>
    </div>
  );
}