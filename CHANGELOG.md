# Registro de cambios (CHANGELOG)

Todos los cambios importantes de TaskConnect se registran en este archivo.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [1.2.0] - 2026-12-10

### Agregado
- Endpoint público `GET /api/health` con el estado, la versión y el tiempo activo de la API (#4).
- Pruebas unitarias del backend con `node:test` y el comando `npm test` (#2).
- Guía de contribución `CONTRIBUTING.md`, plantillas de Issues y Pull Requests, y este CHANGELOG (#1).
- Plantilla de variables de entorno `Backend/.env.example`, sin valores reales (#3).

### Cambiado
- `.gitignore` de la raíz ampliado con variables de entorno, credenciales, compilados y logs (#3).
- Versión de backend y frontend actualizada a 1.2.0.

### Eliminado
- `Backend/proyectoBackend.xml`, volcado de todo el código generado con Repomix (#3).

## [1.1.1] - 2026-12-07

### Cambiado
- Actualización de versiones de dependencias sobre la arquitectura hexagonal.

### Eliminado
- `node_modules` y `package.json` sobrantes en la raíz del repositorio.

## [1.1] - 2026-11-21

### Cambiado
- El backend se reescribió con arquitectura hexagonal (dominio, aplicación, infraestructura y presentación) y TypeORM. La API REST y el frontend no cambiaron.

## [1.0.9] - 2026-10-24

### Cambiado
- Segunda iteración de la solicitud de cambio. Versión estable usada como línea base de la auditoría de calidad (Ingeniería de Software II, primer parcial).

## [1.0.8] - 2026-10-23

### Agregado
- Implementación de la solicitud de cambio sobre el flujo de propuestas.

## [1.0.4] - 2026-08-02

### Cambiado
- Mejoras generales (cuarta iteración) y configuración para producción (Render, Vercel y Supabase).

## [1.0.3] - 2026-07-31

### Cambiado
- Mejoras generales (tercera iteración).

## [1.0.2] - 2026-07-31

### Cambiado
- Mejoras generales (segunda iteración).

## [1.0.1] - 2026-07-27

### Cambiado
- Mejoras generales sobre los módulos de cliente, freelancer y administrador.

## [1.0.0] - 2026-07-22

### Agregado
- Versión inicial del repositorio: estructura `Backend/` y `Frontend/`, `README.md` y `.gitignore`.