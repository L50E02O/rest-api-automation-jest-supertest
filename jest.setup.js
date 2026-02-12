/**
 * Setup global de Jest.
 * Extiende expect con el matcher toMatchSchema para validación de esquemas JSON.
 */
const { matchers } = require('jest-json-schema');
expect.extend(matchers);
