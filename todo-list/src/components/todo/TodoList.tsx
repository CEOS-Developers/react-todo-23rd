import TodoItem from "./TodoItem";
import type { Todo } from "../../types/Todo";

// Props 타입 정의
interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList = ({ todos, onToggle, onDelete }: TodoListProps) => {
  // 1. 아직 완료되지 않은 중요한 할 일 (최상단)
  const importantPending: Todo[] = todos.filter(
    (t) => t.isImportant && !t.completed,
  );

  // 2. 아직 완료되지 않은 일반 할 일
  const normalPending: Todo[] = todos.filter(
    (t) => !t.isImportant && !t.completed,
  );

  // 3. 이미 완료된 모든 할 일 (맨 아래로)
  const completedTodos: Todo[] = todos.filter((t) => t.completed);

  return (
    <div className="flex flex-col gap-2">
      {/* 🚀 중요 미션 영역 */}
      {importantPending.length > 0 &&
        importantPending.map((todo) => (
          <TodoItem
            key={todo.id}
            {...todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}

      {/* 📝 일반 할 일 영역 */}
      <div className="flex flex-col gap-2">
        {normalPending.length > 0 &&
          normalPending.map((todo) => (
            <TodoItem
              key={todo.id}
              {...todo}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
      </div>

      {/* 🏁 완료된 항목 영역 (반투명 처리) */}
      {completedTodos.length > 0 &&
        completedTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            {...todo}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}

      {/* 데이터가 없을 때 */}
      {todos.length === 0 && (
        <p className="text-center py-20 text-text/80 font-medium">
          새로운 할 일을 추가해 보세요! ✨
        </p>
      )}
    </div>
  );
};

export default TodoList;
