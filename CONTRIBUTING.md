# Guía de contribución de TaskConnect

Esta guía explica cómo trabajamos en equipo con Git y GitHub para que cada cambio quede registrado, revisado y relacionado con una solicitud de cambio.

## 1. Reglas básicas

1. **Nadie hace commits directos a `main`.** La rama `main` está protegida: solo recibe cambios por Pull Request.
2. **Todo cambio empieza con un Issue** (solicitud de cambio). El Issue explica qué se quiere cambiar y por qué.
3. **Cada Issue se trabaja en su propia rama**, creada desde `main` actualizado.
4. **Todo Pull Request necesita la aprobación de otro integrante** antes de fusionarse.
5. **Nunca se suben contraseñas, claves API ni archivos `.env`.** Para las variables de entorno se usa `Backend/.env.example` con valores de ejemplo.

## 2. Nombres de ramas

| Prefijo | Uso | Ejemplo |
| --- | --- | --- |
| `feature/` | Funcionalidad nueva | `feature/endpoint-health` |
| `fix/` | Corrección de un error | `fix/validacion-telefono` |
| `docs/` | Documentación | `docs/changelog-contribucion` |
| `test/` | Pruebas | `test/pruebas-backend` |
| `chore/` | Mantenimiento y limpieza | `chore/limpieza-repo` |
| `release/` | Preparación de una versión | `release/v1.2.0` |

## 3. Mensajes de commit

Usamos el formato *Conventional Commits*:

```
tipo: descripción corta en minúsculas (Refs #número-de-issue)
```

| Tipo | Cuándo se usa |
| --- | --- |
| `feat` | Se agrega una funcionalidad |
| `fix` | Se corrige un error |
| `docs` | Solo cambia documentación |
| `test` | Se agregan o corrigen pruebas |
| `chore` | Mantenimiento (configuración, limpieza) |
| `refactor` | Se reorganiza código sin cambiar su comportamiento |

Ejemplo: `test: agrega pruebas unitarias de validaciones de usuario (Refs #2)`

## 4. Flujo de trabajo paso a paso

```bash
# 1. Actualizar main
git switch main
git pull origin main

# 2. Crear la rama de trabajo
git switch -c docs/mi-cambio

# 3. Hacer cambios y confirmarlos (repetir por cada cambio)
git add <archivos>
git commit -m "docs: descripción del cambio (Refs #N)"

# 4. Subir la rama a GitHub
git push -u origin docs/mi-cambio
```

5. En GitHub, abrir un **Pull Request** hacia `main`, escribir `Closes #N` en la descripción y asignar a un compañero como **revisor**.
6. El revisor lee los cambios en la pestaña *Files changed* y elige **Approve** o **Request changes**.
7. Con la aprobación, se presiona **Merge pull request**. El Issue se cierra solo gracias a `Closes #N`.

## 5. Si aparece un conflicto

Un conflicto ocurre cuando dos ramas cambian las mismas líneas de un archivo. Para resolverlo sin perder información:

```bash
git switch mi-rama
git fetch origin              # descarga lo último de GitHub
git merge origin/main         # une main con tu rama y muestra el conflicto
# abrir el archivo, buscar <<<<<<< ======= >>>>>>> y dejar el contenido correcto
git add <archivo>
git commit -m "merge: resuelve conflicto con main (Refs #N)"
git push
```

Antes de borrar algo, se conversa con el autor del otro cambio. La regla del equipo es **conservar el aporte de ambos** siempre que sea posible.

## 6. Versiones

Seguimos *Versionado Semántico* (`MAYOR.MENOR.PARCHE`):

- **MAYOR**: cambios que rompen la compatibilidad de la API.
- **MENOR**: funcionalidades nuevas compatibles.
- **PARCHE**: correcciones y limpieza.

Cada versión publicada tiene una **etiqueta anotada** (`git tag -a vX.Y.Z`) y una entrada en `CHANGELOG.md`.