import TodoItem from "./TodoItem";
import type { Todo } from "../../types/Todo";
import { isVisibleOnDate } from "../../types/date";

interface TodoListProps {
  todos: Todo[];
  currentPageDate: string; // 현재 보고 있는 페이지 날짜 (예: "2024-03-20")
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList = ({
  todos,
  currentPageDate,
  onToggle,
  onDelete,
}: TodoListProps) => {
  // 0. 현재 페이지 날짜에 보여야 하는 데이터만 1차 필터링
  const visibleTodos = todos.filter((todo) =>
    isVisibleOnDate(todo, currentPageDate),
  );

  // 1. 아직 완료되지 않은 중요한 할 일 (최상단)
  const importantPending = visibleTodos.filter(
    (t) => t.isImportant && !t.completed,
  );

  // 2. 아직 완료되지 않은 일반 할 일
  const normalPending = visibleTodos.filter(
    (t) => !t.isImportant && !t.completed,
  );

  // 3. 이미 완료된 할 일 (맨 아래)
  const completedTodos = visibleTodos.filter((t) => t.completed);

  return (
    <div className="flex flex-col gap-4">
      {/* 🔥 중요 미션 영역 */}
      {importantPending.length > 0 && (
        <div className="flex flex-col gap-2">
          {importantPending.map((todo) => (
            <TodoItem
              key={todo.id}
              {...todo}
              currentPageDate={currentPageDate} // 현재 날짜 전달
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* 📝 일반 할 일 영역 */}
      <div className="flex flex-col gap-2">
        {normalPending.map((todo) => (
          <TodoItem
            key={todo.id}
            {...todo}
            currentPageDate={currentPageDate} // 현재 날짜 전달
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* 🏁 완료된 항목 영역 */}
      {completedTodos.length > 0 && (
        <div className="flex flex-col gap-2 pt-4 border-t border-dashed border-accent/30">
          <p className="text-[10px] font-bold text-text/30 px-2 uppercase tracking-widest">
            Done
          </p>
          {completedTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              {...todo}
              currentPageDate={currentPageDate} // 현재 날짜 전달
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}

      {/* 데이터가 없을 때 */}
      {visibleTodos.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text/30 font-medium">이날은 할 일이 없네요! ✨</p>
        </div>
      )}
    </div>
  );
};

export default TodoList;
