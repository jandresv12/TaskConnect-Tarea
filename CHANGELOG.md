# Registro de cambios (CHANGELOG)

Todos los cambios importantes de TaskConnect se registran en este archivo.

El formato se basa en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto usa [Versionado Semántico](https://semver.org/lang/es/).

## [Sin publicar]

### Agregado
- Guía de contribución `CONTRIBUTING.md` con el flujo de ramas, commits, Pull Requests y resolución de conflictos.
- Plantillas de GitHub para solicitudes de cambio (Issues) y Pull Requests.
- Este registro de cambios.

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