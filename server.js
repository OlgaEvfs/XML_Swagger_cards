// Подключаем библиотеки
const express = require("express"); // библиотека (фреймворк) для создания веб-сервера
const path = require("path"); // модуль для работы с путями файловой системы
const setupSwagger = require("./swagger"); // импортируем функцию настройки Swagger
const { readXML, writeXML } = require("./xmlUtils");

// Создаем экземпляр приложения Express
const app = express();
const PORT = 3000;

// Подключаем Swagger документацию
setupSwagger(app);

//указываем путь к данным
const xmlFilePath = path.join(__dirname, "Dat", "dat.xml");

// используем встроенный middleware express.json() для разбора входящих запросов
app.use(express.json());

// используем static для отдачи статичных файлов (html, css, js) из папки public
app.use(express.static("public"));

// --- API маршруты ---

/**
 * @swagger
 * /api/cards:
 *  get:
 *   description: Получить все записи из XML файла
 *   responses:
 *     200:
 *       description: Успешный ответ с массивом записей
 */
app.get("/api/cards", (req, res) => {
    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки данных");
        res.json(result.cards.card || []);
    });
});

/**
 * @swagger
 * /cards/search:
 *   get:
 *     description: Поиск карточки по названию
 *     parameters:
 *       - in: query
 *         name: title
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Результаты поиска
 */
app.get('/cards/search', (req, res) => {
    const title = req.query.title?.trim().toLowerCase();
    if (!title) return res.status(400).send({ message: 'Параметр title обязателен' });

    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const cards = result.cards.card || [];
        const results = cards.filter(card =>
            card.title && card.title[0].toLowerCase().includes(title)
        );
        res.status(200).send(results);
    });
});

/**
 * @swagger
 * /cards/count:
 *   get:
 *     description: Получить количество карточек
 *     responses:
 *       200:
 *         description: Количество карточек
 */
app.get('/cards/count', (req, res) => {
    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        res.status(200).send({ count: allCards.length });
    });
});

/**
 * @swagger
 * /cards/first:
 *   get:
 *     description: Получить первую карточку в списке
 *     responses:
 *       200:
 *         description: Первая карточка
 *       404:
 *         description: Список пуст
 */
app.get('/cards/first', (req, res) => {
    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        if (allCards.length === 0) return res.status(404).send({ message: 'Список пуст' });
        res.status(200).send(allCards[0]);
    });
});

/**
 * @swagger
 * /cards/last:
 *   get:
 *     description: Получить последнюю добавленную карточку
 *     responses:
 *       200:
 *         description: Последний элемент
 *       404:
 *         description: Элементы отсутствуют
 */
app.get('/cards/last', (req, res) => {
    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        if (allCards.length === 0) return res.status(404).send({ message: 'Нет карточек' });
        res.status(200).send(allCards[allCards.length - 1]);
    });
});

/**
 * @swagger
 * /cards/titles-starting-with:
 *   get:
 *     description: Получить карточки, названия которых начинаются с указанной строки
 *     parameters:
 *       - in: query
 *         name: start
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Список карточек
 */
app.get('/cards/titles-starting-with', (req, res) => {
    const start = req.query.start?.trim();
    if (!start) return res.status(400).send({ message: 'Параметр start обязателен' });

    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        const results = allCards.filter(item =>
            (item.title?.[0] || "").startsWith(start)
        );
        res.status(200).send(results);
    });
});

/**
 * @swagger
 * /cards:
 *   post:
 *     description: Создать новую запись
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *     responses:
 *       201:
 *         description: Запись создана
 */
app.post('/cards', (req, res) => {
    const newTitle = req.body.title;
    if (!newTitle) return res.status(400).send({ message: "Поле title обязательно" });

    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        const newCard = {
            id: [String(allCards.length + 1)],
            title: [newTitle]
        };
        allCards.push(newCard);
        result.cards.card = allCards;

        writeXML(xmlFilePath, result, (err) => {
            if (err) return res.status(500).send("Не удалось сохранить XML");
            res.status(201).json(newCard);
        });
    });
});

/**
 * @swagger
 * /cards/update:
 *   post:
 *     description: Обновить существующую карточку
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *               title:
 *                 type: string
 *     responses:
 *       200:
 *         description: Карточка обновлена
 */
app.post('/cards/update', (req, res) => {
    const { id, title } = req.body;
    if (!id || !title) return res.status(400).send({ message: "id и title обязательны" });

    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        const card = allCards.find(c => parseInt(c.id?.[0]) === parseInt(id));

        if (card) {
            card.title = [title];
            writeXML(xmlFilePath, result, (err) => {
                if (err) return res.status(500).send("Не удалось сохранить XML");
                res.status(200).json(card);
            });
        } else {
            res.status(404).send('Карточка не найдена');
        }
    });
});

/**
 * @swagger
 * /cards/rename-by-pattern:
 *   post:
 *     description: Переименовать все карточки, содержащие подстроку
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               pattern:
 *                 type: string
 *               newTitle:
 *                 type: string
 *     responses:
 *       200:
 *         description: Карточки переименованы
 */
app.post('/cards/rename-by-pattern', (req, res) => {
    const { pattern, newTitle } = req.body;
    if (!pattern || !newTitle) return res.status(400).send({ message: 'Нужны pattern и newTitle' });

    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        let count = 0;

        allCards.forEach(card => {
            if (card.title?.[0]?.includes(pattern)) {
                card.title[0] = newTitle;
                count++;
            }
        });

        writeXML(xmlFilePath, result, (err) => {
            if (err) return res.status(500).send("Не удалось сохранить XML");
            res.status(200).send({ message: `Переименовано ${count} карточек` });
        });
    });
});

/**
 * @swagger
 * /cards/{id}:
 *    get:
 *      description: Получить карточку по ID
 *      parameters:
 *          - name: id
 *            in: path
 *            required: true
 *            schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Успех
 */
app.get('/cards/:id', (req, res) => {
    const id = parseInt(req.params.id);
    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Ошибка обработки XML");
        const allCards = result.cards.card || [];
        const card = allCards.find(c => parseInt(c.id?.[0]) === id);

        if (card) {
            res.status(200).json(card);
        } else {
            res.status(404).send('Карточка не найдена');
        }
    });
});

// Маршрут для добавления новой карточки (совместимость с вашим старым кодом)
app.post('/api/add-card', (req, res) => {
    const newCardData = req.body;
    if (!newCardData || !newCardData.title) {
        return res.status(400).send("Отсутствуют необходимые данные");
    }

    readXML(xmlFilePath, (err, result) => {
        if (err) return res.status(500).send("Не удалось получить доступ к данным");
        if (!result.cards.card) result.cards.card = [];
        
        // Преобразуем входящие данные в формат xml2js (массивы)
        const newCard = {};
        Object.keys(newCardData).forEach(key => {
            newCard[key] = [String(newCardData[key])];
        });
        
        result.cards.card.push(newCard);

        writeXML(xmlFilePath, result, (err) => {
            if (err) return res.status(500).send("Не удалось сохранить новые данные");
            res.status(201).send('Карточка успешно добавлена!');
        });
    });
});

//запуск сервера
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`Сервер запущен и работает на http://localhost:${PORT}`);
        console.log(`API документация доступна по адресу http://localhost:${PORT}/api-docs`);
        console.log("Для остановки нажмите CTRL+C");
    });
}

module.exports = app;

