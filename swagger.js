const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Desktop API",
      version: "1.0.0",
      description: "API pour gérer des desktops avec authentification JWT"
    },
    servers: [
      { url: "http://localhost:3000" }
    ],
  },
  apis: ["./routes/*.js"], // chemins vers tes fichiers de routes
};




const swaggerSpec = swaggerJsDoc(options);

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
