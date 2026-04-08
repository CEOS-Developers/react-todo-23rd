import type { Todo } from "../App";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between bg-bg-yellow w-80 px-4 py-3 rounded-2xl shadow-sm">
      {/* 체크박스 */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded flex justify-center items-center transition-colors 
        ${todo.isCompleted ? "bg-[#8dc673]" : "bg-white"}`}
      >
        {todo.isCompleted && (
          <span className="text-white text-sm font-bold">✔</span>
        )}
      </button>

      {/* 투두 내용 */}
      <span
        className={`flex-1 text-center font-medium mx-3 
        ${
          todo.isCompleted ? "line-through text-text-gray" : "text-text-brown"
        }`}
      >
        {todo.text}
      </span>

      {/* 삭제 버튼 */}
      <button
        onClick={() => onDelete(todo.id)}
        className="bg-text-brown text-bg-yellow px-3 py-1 rounded-xl text-sm font-bold"
      >
        삭제
      </button>
    </div>
  );
}
