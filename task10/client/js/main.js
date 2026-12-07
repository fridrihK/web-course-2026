
import {
    getCategories,
    createCategory,
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction
} from './api.js';

import {
    renderCategories,
    renderTransactions,
    renderSummary,
    showMessage
} from './ui.js';

// Получаем элементы формы
const transactionForm = document.getElementById('transaction-form');
const categoryForm = document.getElementById('category-form');

// Храним загруженные категории и операции
let categories = [];
let transactions = [];

// Загрузка категорий
async function loadCategories() {
    try {
        categories = await getCategories();
        renderCategories(categories);
    } catch (error) {
        showMessage(error.message, true);
    }
}

// Загрузка операций
async function loadTransactions(filters = {}) {
    try {
        transactions = await getTransactions(filters);

        renderTransactions(transactions, categories);
        renderSummary(transactions);

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Добавление или изменение операции
transactionForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const amount = Number(document.getElementById('amount').value);
        const category_id = Number(document.getElementById('category').value);
        const date = document.getElementById('date').value;
        const comment = document.getElementById('comment').value;

        if (amount <= 0 || !category_id || !date) {
            showMessage('Заполните все обязательные поля', true);
            return;
        }

        const transaction = {
            amount,
            category_id,
            date,
            comment
        };

        const editId = transactionForm.dataset.editId;

        if (editId) {
            await updateTransaction(editId, transaction);
            showMessage('Операция изменена');
            delete transactionForm.dataset.editId;
        } else {
            await createTransaction(transaction);
            showMessage('Операция добавлена');
        }

        transactionForm.reset();

        await loadTransactions(getCurrentFilters());

    } catch (error) {
        showMessage(error.message, true);
    }
});

// Создание категории
categoryForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const name = document.getElementById('category-name').value.trim();
        const type = document.getElementById('category-type').value;

        if (!name) {
            showMessage('Введите название категории', true);
            return;
        }

        await createCategory({ name, type });

        categoryForm.reset();

        await loadCategories();

        showMessage('Категория создана');

    } catch (error) {
        showMessage(error.message, true);
    }
});

// Удаление операции
document.getElementById('transactions-list').addEventListener('click', async (event) => {
    if (!event.target.classList.contains('delete-button')) {
        return;
    }

    const id = event.target.dataset.id;

    if (!confirm('Удалить эту операцию?')) {
        return;
    }

    try {
        await deleteTransaction(id);

        showMessage('Операция удалена');

        await loadTransactions(getCurrentFilters());

    } catch (error) {
        showMessage(error.message, true);
    }
});

// Получение текущих фильтров
function getCurrentFilters() {
    const filters = {};

    const category = document.getElementById('filter-category').value;
    const type = document.getElementById('filter-type').value;
    const from = document.getElementById('filter-from').value;
    const to = document.getElementById('filter-to').value;

    if (category) filters.category_id = category;
    if (type) filters.type = type;
    if (from) filters.from = from;
    if (to) filters.to = to;

    return filters;
}

// Применение фильтров
document.getElementById('apply-filters').addEventListener('click', () => {
    loadTransactions(getCurrentFilters());
});

// Сброс фильтров
document.getElementById('reset-filters').addEventListener('click', () => {
    document.getElementById('filter-category').value = '';
    document.getElementById('filter-type').value = '';
    document.getElementById('filter-from').value = '';
    document.getElementById('filter-to').value = '';

    loadTransactions();
});

// Первоначальная загрузка данных
async function init() {
    await loadCategories();
    await loadTransactions();
}

init();
