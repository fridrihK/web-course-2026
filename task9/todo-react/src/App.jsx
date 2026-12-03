
import { useState, useEffect, useCallback, useMemo } from 'react'
import TodoForm from './components/TodoForm'
import Filters from './components/Filters'
import Stats from './components/Stats'
import TodoList from './components/TodoList'
import './App.css'

function App() {
    // Общий список задач
   const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem('todos')
        return savedTodos ? JSON.parse(savedTodos) : []
    })

    // Выбранный фильтр
    const [filter, setFilter] = useState('all')
    const [sortOrder, setSortOrder] = useState('newest')

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos])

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
    const toggleTodo = useCallback((id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        )
    }, [])
    // Удаление задачи
    const deleteTodo = useCallback((id) => {
        setTodos(prevTodos =>
            prevTodos.filter(todo => todo.id !== id)
        )
    }, [])

    // Фильтрация задач
    const filteredTodos = useMemo(() => {
        return todos.filter(todo => {
            if (filter === 'active') return !todo.completed
            if (filter === 'completed') return todo.completed
            return true
        })
    }, [todos, filter])

    const sortedTodos = useMemo(() => {
        return [...filteredTodos].sort((a, b) => {
            if (sortOrder === 'alphabet') {
                return a.text.localeCompare(b.text, 'ru')
            }

            if (sortOrder === 'newest') {
                return b.createdAt - a.createdAt
            }

            if (sortOrder === 'oldest') {
                return a.createdAt - b.createdAt
            }
        })
    }, [filteredTodos, sortOrder])

    return (
        <div className="app">
            <h1>Мой Todo-list</h1>

            <TodoForm onAdd={addTodo} />

            <Stats todos={todos} />

            <Filters
                filter={filter}
                onFilterChange={setFilter}
            />

            <select
                value={sortOrder}
                onChange={event => setSortOrder(event.target.value)}
            >
                <option value="alphabet">По алфавиту</option>
                <option value="newest">Сначала новые</option>
                <option value="oldest">Сначала старые</option>
            </select>

            <TodoList
                todos={sortedTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
            />
        </div>
    )
}

export default App
