# Sistema de Avistamientos de Aves

Aplicación web para que voluntarios registren avistamientos de aves (con fotos o videos), los consulten en un listado paginado y vean estadísticas. Está formada por dos aplicaciones que comparten la misma base de datos MySQL:

- **`flask/`**: aplicación principal en Python y Flask (registro, listado, detalle, estadísticas y comentarios).
- **`src/`**: módulo en Java con Spring Boot (buscador de avistamientos y sistema de notas).

> Este repositorio es una **muestra del código**: no incluye la base de datos, datos de prueba ni la configuración necesaria para ejecutarlo.

## Qué incluye

- Registro de voluntarios y de avistamientos, con validación de datos en el servidor y carga de archivos (fotos y videos).
- Listado paginado y ordenable, con página de detalle por avistamiento.
- Estadísticas con gráficos: avistamientos por día, por ave y voluntarios por comuna.
- Comentarios asíncronos en cada avistamiento (sin recargar la página).
- Buscador (Spring Boot) por ave, voluntario o comuna, con resaltado del texto encontrado.
- Notas de 1 a 7 para cada avistamiento, desde un modal.

## Tecnologías

- **Python 3 / Flask**, SQLAlchemy y PyMySQL
- **Java / Spring Boot** (Spring Data JPA, Thymeleaf, Maven)
- **MySQL**
- **HTML, CSS y JavaScript** (peticiones asíncronas con `fetch`)

## Estructura del proyecto

```
flask/
  app.py              # Rutas y lógica de la aplicación Flask
  database/db.py      # Modelos SQLAlchemy y consultas
  utils/              # Validaciones de datos
  templates/          # Plantillas HTML (Jinja2)
  static/             # CSS y JavaScript
src/main/
  java/               # Módulo Spring Boot: controllers, models, services
  resources/          # Plantillas Thymeleaf, CSS, JavaScript y configuración
pom.xml               # Dependencias del módulo Spring Boot
```

## Decisiones de diseño

- **Dos aplicaciones, una base de datos:** el módulo de Spring Boot no depende de Flask; ambas usan las mismas tablas.
- **Acceso a datos:** Flask usa SQLAlchemy (modelos y relaciones con carga anticipada mediante `joinedload`) y Spring usa repositorios de Spring Data JPA.
- **Credenciales:** no están escritas en el código; se leen desde variables de entorno.
- **Validaciones:** los datos del formulario se validan en el servidor (formato de correo y teléfono, rango de fechas, tipo de archivo).
- **Buscador:** filtra en Java sobre los avistamientos obtenidos del repositorio, sin distinguir mayúsculas pero sí acentos (buscar "gorrion" no encuentra "Gorrión").
- **Peticiones asíncronas:** se usa `fetch` para comentarios, estadísticas, buscador y notas.
- **Notas:** solo se aceptan enteros entre 1 y 7, validados en el servidor.
- **Archivos subidos:** se guardan con un nombre generado a partir de su hash.

## Mi aporte y créditos

Proyecto desarrollado de forma individual: backend, acceso a datos, validaciones, vistas y JavaScript de ambas aplicaciones. La estructura del módulo Spring Boot (modelos, repositorios, servicio y controladores) y las plantillas con Thymeleaf se basan en el material auxiliar del curso.

## Contexto

Proyecto desarrollado en el curso Desarrollo de Aplicaciones Web, Universidad de Chile (2026).

## Autor

Andres Donoso — [GitHub](https://github.com/Andriuuwu) · [LinkedIn](https://www.linkedin.com/in/andres-donoso-847304453/)
