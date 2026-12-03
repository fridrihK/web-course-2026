
import { useState } from 'react'

function TodoForm({ onAdd }) {
    const [text, setText] = useState('')
    const [completed, setCompleted] = useState(false)

    function handleSubmit(event) {
        event.preventDefault()

        const trimmedText = text.trim()

        if (trimmedText === '') {
            return
        }

        onAdd(trimmedText, completed)

        setText('')
        setCompleted(false)
    }

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Введите задачу..."
                value={text}
                onChange={event => setText(event.target.value)}
            />

            <select
                value={completed}
                onChange={event =>
                    setCompleted(event.target.value === 'true')
                }
            >
                <option value="false">Не выполнена</option>
                <option value="true">Выполнена</option>
            </select>

            <button type="submit">Добавить</button>
        </form>
    )
}

export default TodoForm
