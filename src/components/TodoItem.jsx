function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
    return (
      <div className="flex items-center justify-between rounded-2xl bg-yellow-300 px-4 py-3 shadow">
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleTodo(todo.id)}
            className="h-5 w-5"
          />
  
          <span
            className={`text-base ${
              todo.completed ? 'line-through opacity-50' : ''
            }`}
          >
            {todo.text}
          </span>
        </div>
  
        <button
          onClick={() => onDeleteTodo(todo.id)}
          className="rounded-lg bg-stone-800 px-3 py-1 text-white"
        >
          삭제
        </button>
      </div>
    );
  }
  
  export default TodoItem;