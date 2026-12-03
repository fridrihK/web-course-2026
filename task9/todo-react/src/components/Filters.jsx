
function Filters({ filter, onFilterChange }) {
    return (
        <div className="filters">
            <button
                className={filter === 'all' ? 'active' : ''}
                onClick={() => onFilterChange('all')}
            >
                Все
            </button>

            <button
                className={filter === 'active' ? 'active' : ''}
                onClick={() => onFilterChange('active')}
            >
                Невыполненные
            </button>

            <button
                className={filter === 'completed' ? 'active' : ''}
                onClick={() => onFilterChange('completed')}
            >
                Выполненные
            </button>
        </div>
    )
}

export default Filters
