
function Stats({ todos }) {
    const total = todos.length

    const completed = todos.filter(todo => todo.completed).length

    const active = total - completed

    return (
        <div className="stats">
            <p>Всего задач: {total}</p>
            <p>Выполнено: {completed}</p>
            <p>Осталось: {active}</p>
        </div>
    )
}

export default Stats
