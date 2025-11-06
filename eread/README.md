# 📚 eRead - Sistema de Gestión de Biblioteca Digital

Sistema bibliotecario moderno desarrollado con **React** y **Clean Architecture**, que permite gestionar libros, autores y categorías con una interfaz intuitiva y funcionalidades avanzadas.

## 🚀 Ejecución del Proyecto

### ⚠️ IMPORTANTE: Configuración de API

Este proyecto requiere una **API backend activa** para funcionar correctamente. Actualmente está configurado con una URL de ngrok que **no está activa**.

### 📋 Pasos para Ejecutar

#### 1. **Instalar Dependencias**
```bash
npm install
```

#### 2. **Configurar tu API Local**
Cambia la URL de la API en el archivo de configuración por tu API local:

**📁 `src/infrastructure/api/config.js`**
```javascript
// Cambia la URL actual por tu API local
export const API_BASE = 'http://localhost:PUERTO_DE_TU_API/api';

// Ejemplo: si tu API corre en puerto 5000
export const API_BASE = 'http://localhost:5000/api';
```

#### 3. **Asegurar que tu API esté corriendo**
Tu API backend debe estar ejecutándose localmente antes de iniciar la aplicación React.

#### 4. **Ejecutar la Aplicación**
```bash
npm start
```

La aplicación se abrirá en `http://localhost:3000`

## 🛠️ Solución de Problemas

### ❌ Si la aplicación no arranca o muestra errores CORS:

1. **Verifica que tu API backend esté ejecutándose localmente**
2. **Confirma que la URL en `config.js` coincida con tu API local**
3. **Asegúrate de que tu API tenga CORS configurado**
4. **Reinicia la aplicación React** (`Ctrl+C` y luego `npm start`)

### ❌ Si ves errores como "Failed to fetch":
- ✅ Tu API backend debe estar corriendo en el puerto especificado
- ✅ La URL en `config.js` debe apuntar a `http://localhost:PUERTO/api`
- ✅ Tu API debe tener CORS configurado para `http://localhost:3000`

### � Nota sobre ngrok
La URL actual de ngrok en el proyecto no está activa. Reemplázala con tu API local como se indica arriba.

## 🎯 Funcionalidades

- ✅ **Gestión de Libros**: Crear, listar y eliminar libros
- ✅ **Gestión de Autores**: Administrar información de autores  
- ✅ **Gestión de Categorías**: Organizar libros por categorías
- ✅ **Búsqueda Avanzada**: Por título y autor en tiempo real
- ✅ **Filtros Múltiples**: Por categoría y autor
- ✅ **Interfaz Responsive**: Optimizada para móviles y desktop

## 🏗️ Arquitectura

- **Frontend**: React 19.2.0 con Tailwind CSS
- **Patrones**: Clean Architecture, Facade, Repository
- **Comunicación**: API REST a través de fetch


---

## 📝 Scripts Disponibles

En el directorio del proyecto puedes ejecutar:

### `npm start`
Ejecuta la aplicación en modo desarrollo.

### `npm test`
Lanza el ejecutor de pruebas en modo interactivo.

### `npm run build`
Construye la aplicación para producción en la carpeta `build`.\
Optimiza la construcción para el mejor rendimiento.

---

**Desarrollado por**: Delmy Cab Y Josue Ciau  
**Tecnologías**: React, Tailwind CSS, Clean Architecture  
**Estado**: Funcional y completo
