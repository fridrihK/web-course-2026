
const API_URL = 'http://localhost:3001';

// Получить категории
export async function getCategories() {
    const response = await fetch(`${API_URL}/categories`);

    if (!response.ok) {
        throw new Error('Не удалось загрузить категории');
    }

    return await response.json();
}

// Создать категорию
export async function createCategory(category) {
    const response = await fetch(`${API_URL}/categories`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(category)
    });

    if (!response.ok) {
        throw new Error('Не удалось создать категорию');
    }

    return await response.json();
}

// Получить операции с фильтрами
export async function getTransactions(filters = {}) {
    const params = new URLSearchParams(filters);

    const response = await fetch(`${API_URL}/transactions?${params}`);

    if (!response.ok) {
        throw new Error('Не удалось загрузить операции');
    }

    return await response.json();
}

// Создать операцию
export async function createTransaction(transaction) {
    const response = await fetch(`${API_URL}/transactions`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    });

    if (!response.ok) {
        throw new Error('Не удалось создать операцию');
    }

    return await response.json();
}

// Изменить операцию
export async function updateTransaction(id, transaction) {
    const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    });

    if (!response.ok) {
        throw new Error('Не удалось изменить операцию');
    }

    return await response.json();
}

// Удалить операцию
export async function deleteTransaction(id) {
    const response = await fetch(`${API_URL}/transactions/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('Не удалось удалить операцию');
    }

    return await response.json();
}
