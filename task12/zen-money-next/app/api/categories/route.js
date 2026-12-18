
import { NextResponse } from 'next/server';
import db from '@/lib/db';

// GET — получить все категории
export async function GET() {
    const categories = db.prepare(
        'SELECT * FROM categories'
    ).all();

    return NextResponse.json(categories);
}

// POST — добавить категорию
export async function POST(request) {
    try {
        const { name, type } = await request.json();

        if (!name || !['income', 'expense'].includes(type)) {
            return NextResponse.json(
                { error: 'Некорректные данные категории' },
                { status: 400 }
            );
        }

        const result = db.prepare(
            'INSERT INTO categories (name, type) VALUES (?, ?)'
        ).run(name, type);

        return NextResponse.json(
            {
                id: Number(result.lastInsertRowid),
                name,
                type
            },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Ошибка при создании категории' },
            { status: 500 }
        );
    }
}
