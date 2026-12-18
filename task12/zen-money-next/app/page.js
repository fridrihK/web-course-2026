
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [balance, setBalance] = useState(0);
    const [income, setIncome] = useState(0);
    const [expenses, setExpenses] = useState(0);

    const [filters, setFilters] = useState({
        category_id: '',
        type: '',
        from: '',
        to: ''
    });

    async function loadData() {
        const [transactionsResponse, categoriesResponse] =
            await Promise.all([
                fetch('/api/transactions'),
                fetch('/api/categories')
            ]);

        const transactionsData = await transactionsResponse.json();
        const categoriesData = await categoriesResponse.json();

        setTransactions(transactionsData);
        setCategories(categoriesData);

        const totalIncome = transactionsData
            .filter(item => item.type === 'income')
            .reduce((sum, item) => sum + item.amount, 0);

        const totalExpenses = transactionsData
            .filter(item => item.type === 'expense')
            .reduce((sum, item) => sum + item.amount, 0);

        setIncome(totalIncome);
        setExpenses(totalExpenses);
        setBalance(totalIncome - totalExpenses);
    }

    useEffect(() => {
        loadData();
    }, []);

    async function applyFilters() {
        const params = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (value) params.append(key, value);
        });

        const response = await fetch(
            `/api/transactions?${params.toString()}`
        );

        const data = await response.json();
        setTransactions(data);
    }

    function resetFilters() {
        setFilters({
            category_id: '',
            type: '',
            from: '',
            to: ''
        });

        loadData();
    }

    return (
        <main>
            <header>
                <h1>Zen-Money</h1>
                <p>Учёт доходов и расходов</p>
            </header>

            <section className="summary">
                <h2>Баланс</h2>
                <div id="balance">{balance}</div>

                <div>
                    <span>Доходы: </span>
                    <span id="income">{income}</span>
                </div>

                <div>
                    <span>Расходы: </span>
                    <span id="expenses">{expenses}</span>
                </div>
            </section>

            <section>
                <h2>Операции</h2>
                <Link href="/add">Добавить операцию</Link>
            </section>

            <section>
                <h2>Фильтры</h2>

                <select
                    value={filters.category_id}
                    onChange={e => setFilters({
                        ...filters,
                        category_id: e.target.value
                    })}
                >
                    <option value="">Все категории</option>
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>

                <select
                    value={filters.type}
                    onChange={e => setFilters({
                        ...filters,
                        type: e.target.value
                    })}
                >
                    <option value="">Все операции</option>
                    <option value="income">Доходы</option>
                    <option value="expense">Расходы</option>
                </select>

                <input
                    type="date"
                    value={filters.from}
                    onChange={e => setFilters({
                        ...filters,
                        from: e.target.value
                    })}
                />

                <input
                    type="date"
                    value={filters.to}
                    onChange={e => setFilters({
                        ...filters,
                        to: e.target.value
                    })}
                />

                <button onClick={applyFilters}>Применить</button>
                <button onClick={resetFilters}>Сбросить</button>
            </section>

            <section>
                <h2>История операций</h2>

                <div id="transactions-list">
                    {transactions.map(transaction => (
                        <div key={transaction.id}>
                            <p>
                                {transaction.category_name}: {transaction.amount}
                            </p>
                            <p>{transaction.date}</p>
                            <p>{transaction.comment}</p>
                            <Link href={`/transaction/${transaction.id}`}>
                                Подробнее
                            </Link>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
