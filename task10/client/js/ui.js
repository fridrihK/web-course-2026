
// Элементы страницы
const balanceElement = document.getElementById('balance');
const incomeElement = document.getElementById('income');
const expensesElement = document.getElementById('expenses');
const categoryElement = document.getElementById('category');
const filterCategoryElement = document.getElementById('filter-category');
const transactionsList = document.getElementById('transactions-list');
const messageElement = document.getElementById('message');

// Показать категории в списках
export function renderCategories(categories) {
    categoryElement.innerHTML = '<option value="">Выберите категорию</option>';
    filterCategoryElement.innerHTML = '<option value="">Все категории</option>';

    categories.forEach(category => {
        const option = document.createElement('option');

        option.value = category.id;
        option.textContent = category.name;

        categoryElement.appendChild(option);

        const filterOption = option.cloneNode(true);
        filterCategoryElement.appendChild(filterOption);
    });
}

// Показать список операций
export function renderTransactions(transactions, categories) {
    transactionsList.innerHTML = '';

    transactions.forEach(transaction => {
        const item = document.createElement('div');
        item.className = 'transaction';

        const category = categories.find(
            category => category.id === transaction.category_id
        );

        const typeClass = transaction.type;

        item.innerHTML = `
            <div>
                <strong class="${typeClass}">
                    ${transaction.type === 'income' ? '+' : '-'}${transaction.amount}
                </strong>
                <div>${transaction.category_name || category?.name || 'Без категории'}</div>
                <div>${transaction.date}</div>
                <div>${transaction.comment || ''}</div>
            </div>

            <div>
                <button class="edit-button">Изменить</button>
                <button class="delete-button">Удалить</button>
            </div>
        `;

        item.querySelector('.edit-button').addEventListener('click', () => {
            const newAmount = prompt('Введите новую сумму:', transaction.amount);

            if (newAmount !== null) {
                document.getElementById('amount').value = newAmount;
                document.getElementById('category').value = transaction.category_id;
                document.getElementById('date').value = transaction.date;
                document.getElementById('comment').value = transaction.comment || '';

                document.getElementById('transaction-form').dataset.editId = transaction.id;
            }
        });

        item.querySelector('.delete-button').dataset.id = transaction.id;

        transactionsList.appendChild(item);
    });
}

// Показать общую статистику
export function renderSummary(transactions) {
    let income = 0;
    let expenses = 0;

    transactions.forEach(transaction => {
        if (transaction.type === 'income') {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    incomeElement.textContent = income;
    expensesElement.textContent = expenses;
    balanceElement.textContent = income - expenses;
}

// Показать сообщение
export function showMessage(message, isError = false) {
    messageElement.textContent = message;
    messageElement.style.color = isError ? 'red' : 'green';
}
