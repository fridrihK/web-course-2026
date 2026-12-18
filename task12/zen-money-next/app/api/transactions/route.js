
import { NextResponse } from 'next/server';
import db from '@/lib/db';

// GET — получить операции с фильтрами
export async function GET(request) {
    const { searchParams } = new URL(request.url);

    const category_id = searchParams.get('category_id');
    const type = searchParams.get('type');
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    let sql = `
        SELECT transactions.*, 
               categories.name AS category_name,
               categories.type AS type
        FROM transactions
        JOIN categories 
            ON transactions.category_id = categories.id
        WHERE 1 = 1
    `;

    const params = [];

    if (category_id) {
        sql += ' AND transactions.category_id = ?';
        params.push(category_id);
    }

    if (type) {
        sql += ' AND categories.type = ?';
        params.push(type);
    }

    if (from) {
        sql += ' AND transactions.date >= ?';
        params.push(from);
    }

    if (to) {
        sql += ' AND transactions.date <= ?';
        params.push(to);
    }

    const transactions = db.prepare(sql).all(...params);

    return NextResponse.json(transactions);
}

// POST — добавить операцию
export async function POST(request) {
    try {
        const { amount, category_id, date, comment } =
            await request.json();

        if (!amount || Number(amount) <= 0 || !category_id || !date) {
            return NextResponse.json(
                { error: 'Некорректные данные операции' },
                { status: 400 }
            );
        }

        const category = db.prepare(
            'SELECT * FROM categories WHERE id = ?'
        ).get(category_id);

        if (!category) {
            return NextResponse.json(
                { error: 'Категория не найдена' },
                { status: 404 }
            );
        }

        const result = db.prepare(`
            INSERT INTO transactions
            (amount, category_id, date, comment)
            VALUES (?, ?, ?, ?)
        `).run(Number(amount), category_id, date, comment || '');

        return NextResponse.json(
            {
                id: Number(result.lastInsertRowid),
                amount: Number(amount),
                category_id,
                date,
                comment: comment || ''
            },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Ошибка при добавлении операции' },
            { status: 500 }
        );
    }
}
