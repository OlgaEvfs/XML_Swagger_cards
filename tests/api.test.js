const request = require('supertest');
const app = require('../server');
const fs = require('fs');
const path = require('path');

// Путь к тестовому XML-файлу (чтобы не портить основной)
const testXmlPath = path.join(__dirname, '../Dat/dat.xml');

describe('API Integration Tests', () => {
    
    test('GET /api/cards should return an array of cards', async () => {
        const response = await request(app).get('/api/cards');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test('GET /cards/count should return the correct count', async () => {
        const response = await request(app).get('/cards/count');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('count');
        expect(typeof response.body.count).toBe('number');
    });

    test('GET /cards/search should find cards by title', async () => {
        // Мы знаем, что в dat.xml есть "Wireless Headphones"
        const response = await request(app).get('/cards/search?title=Wireless');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        if (response.body.length > 0) {
            expect(response.body[0].title[0]).toContain('Wireless');
        }
    });

    test('POST /cards should create a new card', async () => {
        const newCard = { title: 'Test API Card' };
        const response = await request(app)
            .post('/cards')
            .send(newCard);
        
        expect(response.status).toBe(201);
        expect(response.body.title[0]).toBe('Test API Card');
    });

    test('GET /cards/:id should return 404 for non-existing card', async () => {
        const response = await request(app).get('/cards/999999');
        expect(response.status).toBe(404);
    });

    test('GET /api-docs/ should return 200 for Swagger UI', async () => {
        const response = await request(app).get('/api-docs/');
        expect(response.status).toBe(200);
        expect(response.text).toContain('swagger-ui');
    });
});
