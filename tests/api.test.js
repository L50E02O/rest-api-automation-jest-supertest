/**
 * Pruebas de API REST con Jest y Supertest.
 * Ejercita GET, POST, PUT y DELETE contra JSONPlaceholder (API de demostración).
 * Incluye validación de esquemas JSON para las respuestas.
 */

const request = require('supertest');
const {
  postSchema,
  postListItemSchema,
  postCreatedSchema,
} = require('./schemas/post.schema');

const BASE_URL = 'https://jsonplaceholder.typicode.com';

describe('API REST - JSONPlaceholder', () => {
  describe('GET', () => {
    it('GET /posts debe devolver 200 y un array de posts', async () => {
      const response = await request(BASE_URL)
        .get('/posts')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toMatchSchema(postListItemSchema);
    });

    it('GET /posts/:id debe devolver 200 y un post con esquema válido', async () => {
      const response = await request(BASE_URL)
        .get('/posts/1')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toMatchSchema(postSchema);
      expect(response.body.id).toBe(1);
    });

    it('GET /posts/:id con id inexistente debe devolver 404', async () => {
      await request(BASE_URL)
        .get('/posts/99999')
        .expect(404);
    });
  });

  describe('POST', () => {
    it('POST /posts debe crear un recurso y devolver 201 con esquema válido', async () => {
      const payload = {
        title: 'Título de prueba',
        body: 'Cuerpo del post de prueba',
        userId: 1,
      };

      const response = await request(BASE_URL)
        .post('/posts')
        .send(payload)
        .set('Content-Type', 'application/json')
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body).toMatchSchema(postCreatedSchema);
      expect(response.body.title).toBe(payload.title);
      expect(response.body.body).toBe(payload.body);
      expect(response.body.userId).toBe(payload.userId);
    });
  });

  describe('PUT', () => {
    it('PUT /posts/:id debe actualizar el recurso y devolver 200 con esquema válido', async () => {
      const payload = {
        id: 1,
        title: 'Título actualizado',
        body: 'Cuerpo actualizado',
        userId: 1,
      };

      const response = await request(BASE_URL)
        .put('/posts/1')
        .send(payload)
        .set('Content-Type', 'application/json')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toMatchSchema(postSchema);
      expect(response.body.title).toBe(payload.title);
      expect(response.body.body).toBe(payload.body);
    });
  });

  describe('DELETE', () => {
    it('DELETE /posts/:id debe devolver 200', async () => {
      await request(BASE_URL)
        .delete('/posts/1')
        .expect(200);
    });

    it('DELETE /posts/:id debe indicar que el recurso fue eliminado (status 200)', async () => {
      const response = await request(BASE_URL).delete('/posts/99');
      expect([200, 204]).toContain(response.status);
    });
  });
});
