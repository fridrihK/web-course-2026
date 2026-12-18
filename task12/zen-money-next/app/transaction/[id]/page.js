
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function TransactionPage() {
    const { id } = useParams();
    const [transaction, setTransaction] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch(`/api/transactions/${id}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Операция не найдена');
                }
                return response.json();
            })
            .then(data => setTransaction(data))
            .catch(error => setMessage(error.message));
    }, [id]);

    if (message) {
        return (
            <main>
                <p>{message}</p>
                <Link href="/">Вернуться на главную</Link>
            </main>
        );
    }

    if (!transaction) {
        return <main>Загрузка...</main>;
    }

    return (
        <main>
            <header>
                <h1>Zen-Money</h1>
                <p>Подробности операции</p>
            </header>

            <section>
                <h2>{transaction.category_name}</h2>
                <p>Сумма: {transaction.amount}</p>
                <p>Тип: {transaction.type === 'income' ? 'Доход' : 'Расход'}</p>
                <p>Дата: {transaction.date}</p>
                <p>Комментарий: {transaction.comment || 'Нет комментария'}</p>
            </section>

            <Link href="/">Вернуться к операциям</Link>
        </main>
    );
}
