# Zen-Money — Backend

## Описание

Серверная часть приложения для учёта доходов и расходов.
Используемые технологии:
- Node.js
- Express
- SQLite (better-sqlite3)
- CORS
## Установка
Перейти в папку server:
```bash
cd task10/server
```
Установить зависимости:
```bash
npm install
```
## Запуск

```bash
node server.js
```
Сервер запускается по адресу:
http://localhost:3001

## API
### Категории
- GET `/categories` — получить все категории.
- POST `/categories` — создать категорию.
### Операции
- GET `/transactions` — получить операции.
- GET `/transactions?category_id=1` — фильтрация по категории.
- GET `/transactions?type=expense` — фильтрация по типу.
- GET `/transactions?from=2026-12-01&to=2026-12-31` — фильтрация по датам.
- POST `/transactions` — создать операцию.
- PUT `/transactions/:id` — изменить операцию.
- DELETE `/transactions/:id` — удалить операцию.

## Результаты тестирования
Проверены:
- GET и POST для категорий;
![GET категорий](./screenshots/get-categories.png)
![POST категорий](./screenshots/post-categories.png)
- GET и POST для операций;
![GET операций](./screenshots/get-transactions.png)
![POST операций](./screenshots/post-transactions.png)
- фильтрация операций;
![Фильтрация операций](./screenshots/filters.png)
- PUT и DELETE;
![PUT — изменение операции](./screenshots/put-transaction.png)
![DELETE — удаление операции](./screenshots/delete-transaction.png)
- ошибка 404 при обращении к отсутствующей операции;
![Обработка ошибки](./screenshots/error.png)
Все перечисленные проверки пройдены успешно.