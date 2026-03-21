import TodoItem from './TodoItem';

function TodoList({ todos, onToggleTodo, onDeleteTodo }) {
  return (
    <div className="mt-6 space-y-3">
      {todos.length === 0
        ? null
        : todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggleTodo={onToggleTodo}
              onDeleteTodo={onDeleteTodo}
            />
          ))}
    </div>
  );
}

export default TodoList;