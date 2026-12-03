
import { useState } from 'react'
import TodoForm from './components/TodoForm'
import Filters from './components/Filters'
import Stats from './components/Stats'
import TodoList from './components/TodoList'
import './App.css'

function App() {
    // Общий список задач
    const [todos, setTodos] = useState([])

    // Выбранный фильтр
    const [filter, setFilter] = useState('all')

    // Добавление задачи
    function addTodo(text, completed) {
        const newTodo = {
            id: crypto.randomUUID(),
            text: text,
            completed: completed,
            createdAt: Date.now()
        }

        setTodos(prevTodos => [...prevTodos, newTodo])
    }

    // Изменение состояния задачи
    function toggleTodo(id) {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        )
    }

    // Удаление задачи
    function deleteTodo(id) {
        setTodos(prevTodos =>
            prevTodos.filter(todo => todo.id !== id)
        )
    }

    // Фильтрация задач
    const filteredTodos = todos.filter(todo => {
        if (filter === 'active') {
            return !todo.completed
        }

        if (filter === 'completed') {
            return todo.completed
        }

        return true
    })

    return (
        <div className="app">
            <h1>Мой Todo-list</h1>

            <TodoForm onAdd={addTodo} />

            <Stats todos={todos} />

            <Filters
                filter={filter}
                onFilterChange={setFilter}
            />

            <TodoList
                todos={filteredTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
            />
        </div>
    )
}

export default App
