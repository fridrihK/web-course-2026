
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3001;

// Подключаем middleware
app.use(cors());
app.use(express.json());

// Проверочный маршрут
app.get('/', (req, res) => {
    res.send('Zen-Money server is running!');
});

// Получить все категории
app.get('/categories', (req, res) => {
    try {
        const categories = db.prepare(
            'SELECT * FROM categories'
        ).all();

        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: 'Ошибка получения категорий' });
    }
});

// Создать новую категорию
app.post('/categories', (req, res) => {
    try {
        const { name, type } = req.body;

        // Проверяем входные данные
        if (!name || !['income', 'expense'].includes(type)) {
            return res.status(400).json({
                error: 'Укажите название и правильный тип категории'
            });
        }

        const result = db.prepare(
            'INSERT INTO categories (name, type) VALUES (?, ?)'
        ).run(name.trim(), type);

        res.status(201).json({
            id: result.lastInsertRowid,
            name: name.trim(),
            type
        });

    } catch (error) {
        res.status(500).json({ error: 'Ошибка создания категории' });
    }
});
// Получить все операции
// Получить операции с фильтрацией
app.get('/transactions', (req, res) => {
    try {
        const { category_id, type, from, to } = req.query;

        // Начинаем формировать SQL-запрос
        let sql = `
            SELECT
                transactions.*,
                categories.name AS category_name,
                categories.type AS type
            FROM transactions
            JOIN categories
            ON transactions.category_id = categories.id
            WHERE 1 = 1
        `;

        // Значения для подстановки в запрос
        const params = [];

        // Фильтр по категории
        if (category_id) {
            sql += ' AND transactions.category_id = ?';
            params.push(category_id);
        }

        // Фильтр по типу операции
        if (type) {
            sql += ' AND categories.type = ?';
            params.push(type);
        }

        // Фильтр по начальной дате
        if (from) {
            sql += ' AND transactions.date >= ?';
            params.push(from);
        }

        // Фильтр по конечной дате
        if (to) {
            sql += ' AND transactions.date <= ?';
            params.push(to);
        }

        const transactions = db.prepare(sql).all(...params);

        res.json(transactions);

    } catch (error) {
        res.status(500).json({
            error: 'Ошибка получения операций'
        });
    }
});
// Создать новую операцию
app.post('/transactions', (req, res) => {
    try {
        const { amount, category_id, date, comment } = req.body;

        // Проверяем сумму
        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({
                error: 'Сумма должна быть положительным числом'
            });
        }

        // Проверяем существование категории
        const category = db.prepare(
            'SELECT * FROM categories WHERE id = ?'
        ).get(category_id);

        if (!category) {
            return res.status(400).json({
                error: 'Такая категория не существует'
            });
        }

        // Проверяем дату
        if (!date) {
            return res.status(400).json({
                error: 'Укажите дату операции'
            });
        }

        // Добавляем операцию в базу
        const result = db.prepare(`
            INSERT INTO transactions (amount, category_id, date, comment)
            VALUES (?, ?, ?, ?)
        `).run(amount, category_id, date, comment || '');

        res.status(201).json({
            id: result.lastInsertRowid,
            amount,
            category_id,
            date,
            comment: comment || ''
        });

    } catch (error) {
        res.status(500).json({
            error: 'Ошибка создания операции'
        });
    }
});

// Изменить операцию
app.put('/transactions/:id', (req, res) => {
    try {
        const id = req.params.id;
        const { amount, category_id, date, comment } = req.body;

        // Проверяем сумму
        if (typeof amount !== 'number' || amount <= 0) {
            return res.status(400).json({
                error: 'Сумма должна быть положительным числом'
            });
        }

        // Проверяем категорию
        const category = db.prepare(
            'SELECT * FROM categories WHERE id = ?'
        ).get(category_id);

        if (!category) {
            return res.status(400).json({
                error: 'Такая категория не существует'
            });
        }

        // Проверяем дату
        if (!date) {
            return res.status(400).json({
                error: 'Укажите дату операции'
            });
        }

        // Обновляем операцию
        const result = db.prepare(`
            UPDATE transactions
            SET amount = ?, category_id = ?, date = ?, comment = ?
            WHERE id = ?
        `).run(amount, category_id, date, comment || '', id);

        // Проверяем, была ли найдена операция
        if (result.changes === 0) {
            return res.status(404).json({
                error: 'Операция не найдена'
            });
        }

        res.json({
            id: Number(id),
            amount,
            category_id,
            date,
            comment: comment || ''
        });

    } catch (error) {
        res.status(500).json({
            error: 'Ошибка изменения операции'
        });
    }
});
// Удалить операцию
app.delete('/transactions/:id', (req, res) => {
    try {
        const id = req.params.id;

        const result = db.prepare(
            'DELETE FROM transactions WHERE id = ?'
        ).run(id);

        if (result.changes === 0) {
            return res.status(404).json({
                error: 'Операция не найдена'
            });
        }

        res.json({
            message: 'Операция успешно удалена'
        });

    } catch (error) {
        res.status(500).json({
            error: 'Ошибка удаления операции'
        });
    }
});
// Запускаем сервер
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
