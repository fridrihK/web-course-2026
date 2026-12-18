
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AddPage() {
    const [categories, setCategories] = useState([]);
    const [amount, setAmount] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [date, setDate] = useState('');
    const [comment, setComment] = useState('');
    const [message, setMessage] = useState('');

    const [categoryName, setCategoryName] = useState('');
    const [categoryType, setCategoryType] = useState('expense');

    useEffect(() => {
        fetch('/api/categories')
            .then(response => response.json())
            .then(data => setCategories(data));
    }, []);

    async function addTransaction(e) {
        e.preventDefault();

        const response = await fetch('/api/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                amount: Number(amount),
                category_id: Number(categoryId),
                date,
                comment
            })
        });

        const data = await response.json();

        if (response.ok) {
            setMessage('Операция добавлена!');
            setAmount('');
            setCategoryId('');
            setDate('');
            setComment('');
        } else {
            setMessage(data.error || 'Ошибка добавления операции');
        }
    }

    async function addCategory(e) {
        e.preventDefault();

        const response = await fetch('/api/categories', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: categoryName,
                type: categoryType
            })
        });

        const data = await response.json();

        if (response.ok) {
            setMessage('Категория создана!');
            setCategoryName('');
            setCategories([...categories, data]);
        } else {
            setMessage(data.error || 'Ошибка создания категории');
        }
    }

    return (
        <main>
            <header>
                <h1>Zen-Money</h1>
                <p>Учёт доходов и расходов</p>
            </header>

            <section>
                <h2>Добавить операцию</h2>

                <form onSubmit={addTransaction}>
                    <input
                        type="number"
                        placeholder="Сумма"
                        min="0.01"
                        step="0.01"
                        required
                        value={amount}
                        onChange={e => setAmount(e.target.value)}
                    />

                    <select
                        required
                        value={categoryId}
                        onChange={e => setCategoryId(e.target.value)}
                    >
                        <option value="">Выберите категорию</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>

                    <input
                        type="date"
                        required
                        value={date}
                        onChange={e => setDate(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Комментарий"
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                    />

                    <button type="submit">Добавить</button>
                </form>
            </section>

            <section>
                <h2>Добавить категорию</h2>

                <form onSubmit={addCategory}>
                    <input
                        type="text"
                        placeholder="Название категории"
                        required
                        value={categoryName}
                        onChange={e => setCategoryName(e.target.value)}
                    />

                    <select
                        value={categoryType}
                        onChange={e => setCategoryType(e.target.value)}
                    >
                        <option value="expense">Расход</option>
                        <option value="income">Доход</option>
                    </select>

                    <button type="submit">Создать категорию</button>
                </form>
            </section>

            <p>{message}</p>

            <Link href="/">Вернуться к операциям</Link>
        </main>
    );
}
