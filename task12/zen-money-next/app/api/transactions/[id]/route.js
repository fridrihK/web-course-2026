
import { NextResponse } from 'next/server';
import db from '@/lib/db';

// GET — получить одну операцию
export async function GET(request, { params }) {
    const { id } = await params;

    const transaction = db.prepare(`
        SELECT transactions.*,
               categories.name AS category_name,
               categories.type AS type
        FROM transactions
        JOIN categories
            ON transactions.category_id = categories.id
        WHERE transactions.id = ?
    `).get(id);

    if (!transaction) {
        return NextResponse.json(
            { error: 'Операция не найдена' },
            { status: 404 }
        );
    }

    return NextResponse.json(transaction);
}

// PUT — изменить операцию
export async function PUT(request, { params }) {
    try {
        const { id } = await params;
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
            UPDATE transactions
            SET amount = ?, category_id = ?, date = ?, comment = ?
            WHERE id = ?
        `).run(Number(amount), category_id, date, comment || '', id);

        if (result.changes === 0) {
            return NextResponse.json(
                { error: 'Операция не найдена' },
                { status: 404 }
            );
        }

        return NextResponse.json({ message: 'Операция обновлена' });
    } catch (error) {
        return NextResponse.json(
            { error: 'Ошибка при обновлении операции' },
            { status: 500 }
        );
    }
}

// DELETE — удалить операцию
export async function DELETE(request, { params }) {
    const { id } = await params;

    const result = db.prepare(
        'DELETE FROM transactions WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return NextResponse.json(
            { error: 'Операция не найдена' },
            { status: 404 }
        );
    }

    return NextResponse.json(
        { message: 'Операция удалена' }
    );
}
