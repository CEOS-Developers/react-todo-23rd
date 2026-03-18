import TodoItem from "./TodoItem";
import type { Todo } from "../../types/Todo";
import { isVisibleOnDate, checkIsDDay } from "../../utils/date";

interface TodoListProps {
  todos: Todo[];
  currentPageDate: string;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList = ({
  todos,
  currentPageDate,
  onToggle,
  onDelete,
}: TodoListProps) => {
  const visibleTodos = todos.filter((todo) =>
    isVisibleOnDate(todo, currentPageDate),
  );

  // 2. [상단 핑크 구역] 마감 기한(dueDate)이 있는 할 일들
  const timedTodos = visibleTodos
    .filter((t) => t.dueDate !== null)
    .sort((a, b) => {
      // (1) 미완료(false)가 완료(true)보다 위로 오게 함
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }

      // (2) 둘 다 미완료이거나 둘 다 완료인 경우: D-Day 우선
      const aIsDDay = checkIsDDay(a.dueDate, currentPageDate);
      const bIsDDay = checkIsDDay(b.dueDate, currentPageDate);
      if (aIsDDay && !bIsDDay) return -1;
      if (!aIsDDay && bIsDDay) return 1;

      // (3) 나머지는 최신순(id 내림차순)
      return b.id - a.id;
    });

  // 3. [하단 화이트 구역] 마감 기한이 없는 일반 할 일들
  const dailyTodos = visibleTodos
    .filter((t) => t.dueDate === null)
    .sort((a, b) => {
      // (1) 미완료(false)가 완료(true)보다 위로 오게 함
      if (a.completed !== b.completed) {
        return a.completed ? 1 : -1;
      }
      // (2) 나머지는 최신순
      return b.id - a.id;
    });

  return (
    <div className="flex flex-col gap-4 h-full pb-4 min-h-0">
      {/* [상단 섹션] 기한이 있는 할 일 */}
      <div className="bg-accent  shrink-0 overflow-y-scroll rounded-[20px] min-h-20 max-h-45 p-4 flex flex-col gap-1">
        {timedTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            {...todo}
            currentPageDate={currentPageDate}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* 📝 [하단 섹션] 오늘 할 일 (흰색 배경) */}
      <div className="bg-container rounded-[20px] p-4 gap-1 flex-1 min-h-0">
        <h3 className="text-add font-bold text-sm fixed bg-container/40 p-3 w-full ">
          오늘 할 일
        </h3>
        {dailyTodos.length > 0 ? (
          <div className="flex flex-1 flex-col gap-2 overflow-y-scroll mt-10 min-h-0">
            {dailyTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                {...todo}
                currentPageDate={currentPageDate}
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))}
          </div>
        ) : (
          <div className="flex-1 flex items-center h-full justify-center text-gray-300 text-sm py-20">
            할 일이 비어 있어요!
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
