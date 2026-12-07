
const Database = require('better-sqlite3');

// Создаём или открываем базу данных
const db = new Database('database.sqlite');

// Создаём таблицы
db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
    );

    CREATE TABLE IF NOT EXISTS transactions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        amount REAL NOT NULL,
        category_id INTEGER NOT NULL,
        date TEXT NOT NULL,
        comment TEXT,
        FOREIGN KEY (category_id) REFERENCES categories(id)
    );
`);

// Проверяем, есть ли категории
const categoriesCount = db.prepare(
    'SELECT COUNT(*) AS count FROM categories'
).get();

// Если категорий нет, добавляем стартовые
if (categoriesCount.count === 0) {
    const insertCategory = db.prepare(
        'INSERT INTO categories (name, type) VALUES (?, ?)'
    );

    insertCategory.run('Еда', 'expense');
    insertCategory.run('Транспорт', 'expense');
    insertCategory.run('Зарплата', 'income');
}

module.exports = db;
