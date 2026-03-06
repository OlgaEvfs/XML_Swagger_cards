const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const swaggerDefinition = {
    openapi: "3.0.0",
    info: {
        title: "Cards_swagger",
        version: "1.0.0",
        description: "Документация и тестирование API через Swagger UI",
    },
    servers: [
        {
            url: "http://localhost:3000"
        },
    ],
};

const options = {
    swaggerDefinition,
    apis: ["./server.js"], // Путь к файлу(ам) с аннотациями Swagger
};

const swaggerSpec = swaggerJSDoc(options);

function setupSwagger(app) {
    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = setupSwagger;
