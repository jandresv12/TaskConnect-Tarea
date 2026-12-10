# Pruebas unitarias del backend

Las pruebas usan el *test runner* nativo de Node.js (`node:test`), así que **no hace falta instalar ninguna dependencia extra** ni tener la base de datos encendida.

## Cómo ejecutarlas

Desde la carpeta `Backend`:

```bash
npm test
```

## Qué se prueba

| Archivo | Capa | Qué comprueba |
| --- | --- | --- |
| `validaciones-usuario.test.js` | Aplicación | Nombre completo, correo, teléfono de Ecuador y reglas de contraseña segura |
| `validaciones-negocio.test.js` | Aplicación | Textos con mínimo y máximo, montos, dominios de correo y perfil según el rol |
| `proyecto-specification.test.js` | Dominio | Filtros de búsqueda de proyectos (categoría y presupuesto) |

## Cómo agregar una prueba nueva

1. Crear un archivo con el nombre `algo.test.js` dentro de esta carpeta.
2. Importar `test`, `describe` desde `node:test` y `assert` desde `node:assert/strict`.
3. Ejecutar `npm test`: Node encuentra los archivos `*.test.js` automáticamente.