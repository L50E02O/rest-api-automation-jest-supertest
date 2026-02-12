# REST API Automation - Jest & Supertest

Framework de automatización para APIs REST en Node.js usando **Jest** y **Supertest**. Proyecto de portafolio orientado a QA Automation en backend.

## Requisitos

- Node.js (v18 o superior recomendado)
- npm

## Instalación

```bash
npm install
```

## Ejecución de pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas con reporte de cobertura
npm run test:coverage
```

El reporte de cobertura se genera en la carpeta `coverage/`. Puedes abrir `coverage/lcov-report/index.html` en el navegador.

## Estructura del proyecto

```
rest-api-automation-jest-supertest/
  jest.config.js       # Configuración de Jest
  jest.setup.js        # Setup global (matchers de JSON Schema)
  package.json
  tests/
    api.test.js        # Pruebas GET, POST, PUT, DELETE
    schemas/
      post.schema.js   # Esquemas JSON para validación
```

## Pruebas incluidas

- **GET**: listado de recursos y recurso por ID; validación de esquema y código 404 para ID inexistente.
- **POST**: creación de recurso; validación de esquema y código 201.
- **PUT**: actualización de recurso; validación de esquema y código 200.
- **DELETE**: eliminación de recurso; validación de código 200.

Las respuestas se validan contra esquemas JSON definidos en `tests/schemas/post.schema.js` mediante el matcher `toMatchSchema` (jest-json-schema).

## API utilizada

Se utiliza [JSONPlaceholder](https://jsonplaceholder.typicode.com) como API de demostración (no requiere autenticación).

---

## Importancia de la pirámide de pruebas en backend

En backend, la **pirámide de pruebas** ordena los esfuerzos de testing por tipo y cantidad:

1. **Base (más pruebas): pruebas unitarias**  
   Prueban funciones, módulos y lógica de negocio de forma aislada, con mocks de dependencias. Son rápidas, baratas de mantener y dan feedback inmediato. En APIs, aquí entran tests de validadores, formateadores, reglas de negocio y servicios desacoplados.

2. **Centro: pruebas de integración / API**  
   Prueban que los componentes trabajen bien juntos: HTTP, base de datos, caché, etc. Las pruebas con Supertest contra endpoints reales (GET, POST, PUT, DELETE) pertenecen a esta capa: validan contrato, códigos de estado y estructura de la respuesta (por ejemplo con esquemas JSON). Son más lentas que las unitarias pero detectan fallos de integración.

3. **Cima (menos pruebas): pruebas E2E**  
   Simulan flujos completos de usuario o sistemas externos. Son las más lentas y frágiles; se usan para escenarios críticos y humo.

**Por qué importa en backend**

- **Velocidad**: muchas pruebas unitarias y un conjunto estable de pruebas de API permiten ejecutar el suite a menudo sin bloquear el desarrollo.
- **Estabilidad**: las pruebas de API bien diseñadas (datos controlados, esquemas definidos) dan confianza en el contrato del API sin depender de la UI.
- **Mantenibilidad**: la pirámide evita depender solo de E2E; cuando algo falla, suele ser más fácil localizar el error en unitarias o en un test de API concreto.

Este repositorio se centra en la capa de **pruebas de API** (integración) con validación de esquemas, alineado con la pirámide de pruebas en un contexto de backend y QA automatizado.
