import React, { useState, useEffect, useCallback } from 'react';
import { BibliotecaFacade } from './application/facade/BibliotecaFacade';
import Navbar from './presentation/components/layout/Navbar';
import Loading from './presentation/components/common/Loading';
import VistaLibros from './presentation/components/libros/VistaLibros';
import VistaAutores from './presentation/components/autores/VistaAutores';
import VistaCategorias from './presentation/components/categorias/VistaCategorias';

export default function App() {
  const [facade] = useState(() => new BibliotecaFacade());
  const [vista, setVista] = useState('libros');
  const [libros, setLibros] = useState([]);
  const [autores, setAutores] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [filtroAutor, setFiltroAutor] = useState('');
  const [busqueda, setBusqueda] = useState('');

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    try {
      const [librosData, autoresData, categoriasData] = await Promise.all([
        facade.obtenerLibros(),
        facade.obtenerAutores(),
        facade.obtenerCategorias(),
      ]);
      setLibros(librosData);
      setAutores(autoresData);
      setCategorias(categoriasData);
    } catch (error) {
      alert('Error al cargar datos: ' + error.message);
    }
    setLoading(false);
  }, [facade]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const librosFiltrados = () => {
    let resultado = libros;
    
    if (busqueda) {
      resultado = facade.buscarLibros(resultado, busqueda);
    }
    
    if (filtroCategoria) {
      resultado = facade.filtrarLibrosPorCategoria(resultado, filtroCategoria);
    }
    
    if (filtroAutor) {
      resultado = facade.filtrarLibrosPorAutor(resultado, filtroAutor);
    }
    
    return resultado;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar vista={vista} setVista={setVista} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <Loading />
        ) : (
          <>
            {vista === 'libros' && (
              <VistaLibros
                libros={librosFiltrados()}
                autores={autores}
                categorias={categorias}
                facade={facade}
                onActualizar={cargarDatos}
                filtroCategoria={filtroCategoria}
                setFiltroCategoria={setFiltroCategoria}
                filtroAutor={filtroAutor}
                setFiltroAutor={setFiltroAutor}
                busqueda={busqueda}
                setBusqueda={setBusqueda}
              />
            )}
            {vista === 'autores' && (
              <VistaAutores
                autores={autores}
                facade={facade}
                onActualizar={cargarDatos}
              />
            )}
            {vista === 'categorias' && (
              <VistaCategorias
                categorias={categorias}
                facade={facade}
                onActualizar={cargarDatos}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}