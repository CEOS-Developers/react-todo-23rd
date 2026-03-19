import type { Todo } from "../../types/Todo";
import { checkIsDDay } from "../../types/date";

type TodoItemProps = Todo & {
  currentPageDate: string;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

const TodoItem = ({
  id,
  todo,
  completed,
  isImportant,
  dueDate,
  currentPageDate,
  onToggle,
  onDelete,
}: TodoItemProps) => {
  const isDDay = checkIsDDay(dueDate, currentPageDate);

  return (
    <div
      className={`flex flex-row items-center gap-3 p-3 rounded-xl transition-all  ${completed ? "opacity-40" : ""}`}
    >
      {/* 커스텀 체크박스 */}
      <button
        onClick={() => onToggle(id)}
        className={`w-5 h-5 rounded-md border-2 border-accent flex items-center justify-center transition-colors
          ${dueDate ? "border-white" : ""}
           ${completed ? (isDDay ? "bg-white text-add" : "bg-accent text-white") : "bg-transparent"}`}
      >
        {completed && "✓"}
      </button>

      <h2
        className={`flex-1 text-text font-medium ${completed ? "line-through" : ""}`}
      >
        {todo}
      </h2>

      {/* 날짜 배지 */}
      {dueDate && (
        <p
          className={`text-[10px] px-2 py-0.5 rounded-full font-bold 
          ${isDDay ? "bg-add text-white" : "border-[1.5px] border-add text-add"}`}
        >
          {isDDay ? "D-DAY" : dueDate.split("-").slice(1).join("/")}
        </p>
      )}

      {isImportant && (
        <p className={`${isDDay ? "text-white" : "text-add "} text-lg`}>★</p>
      )}

      <button
        onClick={() => onDelete(id)}
        className={`px-2 py-1 rounded text-[10px] transition-colors
          bg-delete text-white hover:bg-delete-hover`}
      >
        삭제
      </button>
    </div>
  );
};

export default TodoItem;
