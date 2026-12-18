
import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.VERCEL
    ? '/tmp/database.sqlite'
    : path.join(process.cwd(), 'database.sqlite');

const db = new Database(dbPath);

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

const categoriesCount = db.prepare(
    'SELECT COUNT(*) AS count FROM categories'
).get();

if (categoriesCount.count === 0) {
    const insertCategory = db.prepare(
        'INSERT INTO categories (name, type) VALUES (?, ?)'
    );

    insertCategory.run('Еда', 'expense');
    insertCategory.run('Транспорт', 'expense');
    insertCategory.run('Зарплата', 'income');
}

export default db;
