//Ждем, пока структура HTML-документа будет загружена
document.addEventListener('DOMContentLoaded', ()=> {

    //получаем ссылки на нужные элементы DOM
    const cardListContainer = document.getElementById('card-list-container');
    const addCardForm = document.getElementById('add-card-form');

    //Создаем функции для получения игр с сервера и отображения на странице
    const fetchAndDisplayCards = async () => {
        try {
            // отправляем GET-запрос к нашему API для получения списка игр
            const response = await fetch('/api/cards');
            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.statusText}`);
            }
            // Парсим ответ из JSON
            const cards = await response.json();

            //очистим контейнер перед обновлением данных
            cardListContainer.innerHTML = '';

            //ПРоверяем, есть ли игры в полученных данных
            if (cards && cards.length > 0) {
                //проходимся по каждой игре
                cards.forEach(card => {
                    // Создаем новый div-элемент для карточки игры
                    const cardCard = document.createElement('div');
                    cardCard.className = 'card-card';

                    // заполняем карточку игры данными из конкретного game
                    cardCard.innerHTML = `
                        <img src="${card.image}" alt="Изображение товара">
                        <h3>${card.title}</h3>
                        <p><strong>Дата изготовления:</strong>${card.manufactureDate}</p>
                        <p><strong>Категория:</strong>${card.category}</p>
                        <p><strong>Описание:</strong>${card.description}</p>
                    `;
                    //выводим созданную карточку в контейнер на страницу
                    cardListContainer.appendChild(cardCard);
                });

            } else {
                //если игр нет, просто выводим сообщение
                cardListContainer.innerHTML = '<p>В базе нет игр</p>';
            }

        } catch (error) {
            //в случае ошибки выводим ее в консоль и на страницу
            console.error('Ошибка при получении данных об играх', error);
            cardListContainer.innerHTML = "<p>Не удалось загрузить данные. Проверьте запущен ли сервер!</p>";
        }
    };
    /**
     * Обработчик события отправки формы
     */

    addCardForm.addEventListener('submit', async (event) => {
        //предотвращаем стандартное поведение формы (перезагрузку страницы)
        event.preventDefault();

        //собираем данные из полей формы в обьект
        const newCard = {
            title: document.getElementById('title').value,
            manufactureDate: document.getElementById('manufactureDate').value,
            category: document.getElementById('category').value,
            description: document.getElementById('description').value,
            image: document.getElementById('image').value
        };

        try {
            //отправляем POST-запрос на сервер для добавления новой игры
            const response = await fetch('/api/add-card' , {
                method: 'POST',
                headers : {
                    'Content-type': 'application/json' //указываем, что в теле запроса - JSON
                },
                body: JSON.stringify(newCard) // преобразуем обьект в JSON
            });

            if (!response.ok) {
                throw new Error (`ошибка сервера: ${await response.text()}`);
            }

            //если игра успешно добавлена, то очищаем поля формы
            addCardForm.reset();

            //обновляем список игр на странице, чтобы увидеть новую запись
            fetchAndDisplayCards();

        } catch (error) {
            //В случае ошибки, выводим ее в консоль и показываем пользователю
            console.error("Ошибка при добавлении игры", error);
            alert(`Не удалось добавить игру. Ошибка: ${error.message}`);
        }

    });
    //Первоначальная загрузка и отображение игр при загрузке страницы
    fetchAndDisplayCards();

});