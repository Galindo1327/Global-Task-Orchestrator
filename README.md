# ImagineApps Technical Test

## Descripción del proyecto
Este repositorio contiene una aplicación full stack para gestión de tareas, desarrollada como prueba técnica. El sistema permite crear tareas, listarlas y actualizar su estado entre `pending` y `completed`.

La solución está organizada en dos aplicaciones principales:

- `backend`: API REST en Ruby on Rails con MongoDB.
- `frontend`: aplicación en Angular que consume la API y gestiona el estado de UI de forma reactiva.

## Objetivo funcional
Implementar un flujo completo Frontend -> API -> Base de datos -> Frontend, incluyendo:

- creación de tareas,
- visualización en lista,
- actualización de estado,
- validaciones de dominio,
- prueba E2E,
- ejecución por contenedores con Docker Compose,
- base para despliegue automático a staging mediante CI/CD.

## Arquitectura

### Backend
- API REST con endpoints de tareas.
- Persistencia en MongoDB usando Mongoid.
- Validaciones de negocio en modelo (`title` único, `status` válido).
- Serialización JSON para consumo por frontend.

Endpoints principales:

- `GET /tasks` - lista tareas.
- `POST /tasks` - crea tarea.
- `PATCH /tasks/:id` - actualiza estado.

### Frontend
- Angular Standalone Components.
- Formulario reactivo para crear tareas.
- Lista de tareas con actualización inmediata en UI.
- Servicio con `HttpClient` para integración API.
- Manejo reactivo de datos con RxJS (`BehaviorSubject`).
- Estilos con Tailwind CSS.

### Pruebas E2E
- Cypress para validar flujo completo de creación de tarea:
  - abrir aplicación,
  - completar formulario,
  - enviar tarea,
  - verificar render en lista,
  - recargar y confirmar persistencia.

## Tecnologías utilizadas

### Backend
- Ruby
- Ruby on Rails (API)
- MongoDB
- Mongoid

### Frontend
- Angular
- TypeScript
- RxJS
- Tailwind CSS

### Testing
- Cypress

### Infraestructura y DevOps
- Docker
- Docker Compose
- Nginx (contenedor frontend)
- GitHub Actions (workflow de staging)

## Estructura del repositorio

- [backend](backend)
- [frontend](frontend)
- [docker-compose.yml](docker-compose.yml)
- [.github/workflows/staging.yml](.github/workflows/staging.yml)

## Ejecución local sin Docker

### Backend
```bash
cd backend
bundle install
bundle exec rails s -p 3000
```

### Frontend
```bash
cd frontend
npm install
npm start
```

Aplicación frontend: `http://localhost:4200`

Healthcheck backend: `http://localhost:3000/up`

## Ejecución con Docker Compose

Desde la raíz del proyecto:

```bash
docker compose up -d --build
```

Servicios levantados:

- Frontend: `http://localhost:4200`
- Backend: `http://localhost:3000`
- MongoDB: `localhost:27017`

Ver estado de contenedores:

```bash
docker compose ps
```

Detener servicios:

```bash
docker compose down
```

## Pruebas E2E

```bash
cd frontend
npm run cypress:run
```

Archivo principal de prueba:

- [frontend/cypress/e2e/tasks-flow.cy.js](frontend/cypress/e2e/tasks-flow.cy.js)

## CI/CD de staging
Se incluye un workflow en GitHub Actions para:

1. validar build de frontend,
2. validar arranque básico de backend,
3. desplegar por SSH en un servidor de staging con Docker Compose.

Archivo:

- [.github/workflows/staging.yml](.github/workflows/staging.yml)

Variables requeridas en GitHub Secrets:

- `STAGING_HOST`
- `STAGING_USER`
- `STAGING_SSH_KEY`
- `STAGING_APP_PATH`

## Autoría
Galindo1327
