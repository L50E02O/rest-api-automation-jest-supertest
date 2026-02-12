/**
 * Esquemas JSON para validar respuestas de la API de posts.
 * Usados con jest-json-schema (toMatchSchema).
 */

/** Esquema de un objeto post individual (GET /posts/:id) */
const postSchema = {
  type: 'object',
  properties: {
    userId: { type: 'integer' },
    id: { type: 'integer' },
    title: { type: 'string' },
    body: { type: 'string' },
  },
  required: ['userId', 'id', 'title', 'body'],
  additionalProperties: false,
};

/** Esquema de un elemento dentro del array de posts (GET /posts) */
const postListItemSchema = {
  type: 'object',
  properties: {
    userId: { type: 'integer' },
    id: { type: 'integer' },
    title: { type: 'string' },
    body: { type: 'string' },
  },
  required: ['userId', 'id', 'title', 'body'],
  additionalProperties: false,
};

/** Esquema de la respuesta POST (post creado) */
const postCreatedSchema = {
  type: 'object',
  properties: {
    id: { type: 'integer' },
    userId: { type: 'integer' },
    title: { type: 'string' },
    body: { type: 'string' },
  },
  required: ['id', 'userId', 'title', 'body'],
  additionalProperties: false,
};

module.exports = {
  postSchema,
  postListItemSchema,
  postCreatedSchema,
};
