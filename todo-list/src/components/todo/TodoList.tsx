import TodoItem from "./TodoItem";
import type { Todo } from "../../types/Todo";
import { isVisibleOnDate, checkIsDDay } from "../../types/date";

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
  // 1. 현재 날짜 페이지에 노출되어야 할 데이터 필터링
  const visibleTodos = todos.filter((todo) =>
    isVisibleOnDate(todo, currentPageDate),
  );

  // 2. [상단 핑크 구역] 마감 기한(dueDate)이 있는 할 일들
  const timedTodos = visibleTodos
    .filter((t) => t.dueDate !== null)
    .sort((a, b) => {
      // D-Day인 것을 최상단으로 올리기
      const aIsDDay = checkIsDDay(a.dueDate, currentPageDate);
      const bIsDDay = checkIsDDay(b.dueDate, currentPageDate);
      if (aIsDDay && !bIsDDay) return -1;
      if (!aIsDDay && bIsDDay) return 1;
      // 그 외에는 최신순 정렬
      return b.id - a.id;
    });

  // 3. [하단 화이트 구역] 마감 기한이 없는 일반 할 일들
  const dailyTodos = visibleTodos
    .filter((t) => t.dueDate === null)
    .sort((a, b) => b.id - a.id); // 최신순

  return (
    <div className="flex flex-col gap-4 mt-16">
      {/* 📅 [상단 섹션] 기한이 있는 할 일 (핑크 배경) */}
      {timedTodos.length > 0 && (
        <div className="bg-accent max-h-60 overflow-y-scroll rounded-[20px] p-4 flex flex-col gap-2">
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
      )}

      {/* 📝 [하단 섹션] 오늘 할 일 (흰색 배경) */}
      <div className="bg-white rounded-[20px] max-h-120 p-4 overflow-y-scroll flex flex-col gap-2 min-h-[300px]">
        <h3 className="text-add font-bold text-sm mb-2">오늘 할 일</h3>
        {dailyTodos.length > 0 ? (
          <div className="flex flex-col gap-2">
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
          <div className="flex-1 flex items-center justify-center text-gray-300 text-sm py-20">
            할 일이 비어 있어요!
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;
