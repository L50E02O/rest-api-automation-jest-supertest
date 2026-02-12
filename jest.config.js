/**
 * Configuración de Jest para el framework de automatización de APIs.
 * Habilita cobertura y el setup de matchers de validación JSON Schema.
 */
module.exports = {
  testEnvironment: 'node',
  coverageDirectory: 'coverage',
  collectCoverageFrom: ['tests/**/*.js'],
  testMatch: ['**/tests/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  verbose: true,
};
