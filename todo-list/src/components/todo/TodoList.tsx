import TodoItem from "./TodoItem";
import type { Todo } from "../../types/Todo";
import { isVisibleOnDate, checkIsDDay } from "../../utils/date";

interface TodoListProps {
  todos: Todo[];
  currentPageDate: string;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

// 정렬 로직 분리
const sortTimedTodos = (currentPageDate: string) => (a: Todo, b: Todo) => {
  if (a.completed !== b.completed) return a.completed ? 1 : -1;
  const aIsDDay = checkIsDDay(a.dueDate, currentPageDate);
  const bIsDDay = checkIsDDay(b.dueDate, currentPageDate);
  if (aIsDDay !== bIsDDay) return aIsDDay ? -1 : 1;
  return b.id - a.id;
};

const sortByCompletionThenRecent = (a: Todo, b: Todo) => {
  if (a.completed !== b.completed) return a.completed ? 1 : -1;
  return b.id - a.id;
};

const TodoList = ({
  todos,
  currentPageDate,
  onToggle,
  onDelete,
}: TodoListProps) => {
  const visibleTodos = todos.filter((todo) =>
    isVisibleOnDate(todo, currentPageDate),
  );

  const timedTodos = visibleTodos
    .filter((t) => t.dueDate !== null)
    .sort(sortTimedTodos(currentPageDate));

  const dailyTodos = visibleTodos
    .filter((t) => t.dueDate === null)
    .sort(sortByCompletionThenRecent);

  // 공통 props 묶기
  const commonItemProps = { currentPageDate, onToggle, onDelete };

  return (
    <div className="flex flex-col gap-4 h-full pb-4 min-h-0">
      <div className="bg-accent shrink-0 overflow-y-scroll rounded-[20px] min-h-20 max-h-45 p-4 flex flex-col gap-1">
        {timedTodos.map((todo) => (
          <TodoItem key={todo.id} {...todo} {...commonItemProps} />
        ))}
      </div>

      <div className="bg-container rounded-[20px] p-4 flex flex-col flex-1 min-h-0">
        <h3 className="text-add font-bold text-sm shrink-0 pb-2">오늘 할 일</h3>
        {dailyTodos.length > 0 ? (
          <div className="flex flex-col gap-2 overflow-y-scroll flex-1 min-h-0">
            {dailyTodos.map((todo) => (
              <TodoItem key={todo.id} {...todo} {...commonItemProps} />
            ))}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-300 text-sm">
            할 일이 비어 있어요!
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
