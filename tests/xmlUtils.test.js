const { readXML, writeXML } = require('../xmlUtils'); // Путь обновлен: шаг назад
const fs = require('fs');
const path = require('path');

const testFilePath = path.join(__dirname, 'test_data.xml');

describe('xmlUtils Unit Tests', () => {
    beforeEach(() => {
        const initialXml = `<cards><card><id>1</id><title>Test Card</title></card></cards>`;
        fs.writeFileSync(testFilePath, initialXml, 'utf8');
    });

    afterAll(() => {
        if (fs.existsSync(testFilePath)) {
            fs.unlinkSync(testFilePath);
        }
    });

    test('readXML should correctly parse XML to JSON', (done) => {
        readXML(testFilePath, (err, result) => {
            expect(err).toBeNull();
            expect(result.cards.card).toBeDefined();
            expect(result.cards.card[0].title[0]).toBe('Test Card');
            done();
        });
    });

    test('writeXML should correctly save JSON to XML file', (done) => {
        const newData = {
            cards: {
                card: [{ id: ['2'], title: ['New Card'] }]
            }
        };

        writeXML(testFilePath, newData, (err) => {
            expect(err).toBeNull();
            readXML(testFilePath, (err, result) => {
                expect(result.cards.card[0].title[0]).toBe('New Card');
                done();
            });
        });
    });
});
