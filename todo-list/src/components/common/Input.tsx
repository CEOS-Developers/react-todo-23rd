import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import type { Todo } from "../../types/Todo";

interface InputProps {
  onAddTodo?: (todos: Todo[]) => void;
}

const Input = ({ onAddTodo }: InputProps) => {
  const [todo, setTodo] = useState("");
  const [isImportant, setIsImportant] = useState(false);
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowDatePicker(!showDatePicker);
  };

  const handleSubmit = () => {
    if (!todo.trim()) return;

    const newTodo = {
      id: Date.now(),
      todo,
      isImportant,
      dueDate: dueDate ? (dueDate as Date).toLocaleDateString() : null,
      completed: false,
    };

    const savedTodos = JSON.parse(localStorage.getItem("todos") || "[]");
    localStorage.setItem("todos", JSON.stringify([newTodo, ...savedTodos]));

    const updatedTodos = [newTodo, ...savedTodos];
    localStorage.setItem("todos", JSON.stringify(updatedTodos));

    if (onAddTodo) onAddTodo(updatedTodos);

    // Reset
    setTodo("");
    setIsImportant(false);
    setDueDate(null);
    setShowDatePicker(false);
  };

  return (
    <>
      <div className="w-full mx-auto px-2 py-0 bg-container rounded-full focus-within:ring focus-within:ring-[1.5px] focus-within:ring-accent">
        <div className="flex justify-between items-center gap-3">
          <button
            onClick={() => setIsImportant(!isImportant)}
            className={`text-xl text-add `}
          >
            {isImportant ? "★" : "☆"}
          </button>

          <input
            type="text"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            className="flex-1 bg-transparent text-text focus:outline-none py-2 transition-all"
            placeholder="오늘의 할 일은?"
          />

          <button
            onClick={handleSubmit}
            onContextMenu={handleContextMenu}
            className="bg-add text-white px-3 py-1 rounded-full text-sm hover:bg-add-hover "
          >
            등록
          </button>
        </div>

        {/* 커스텀 캘린더 영역 */}
      </div>

      <div>
        {showDatePicker && (
          <div className=" mb-0 mr-0 p-3 flex flex-col items-end-safe animate-in slide-in-from-top-2">
            <p className="text-[11px] font-bold text-text mb-2">
              마감 기한 선택
            </p>
            <DatePicker
              selected={dueDate}
              onChange={(date: Date | null) => setDueDate(date)}
              inline // 달력을 항상 펼쳐진 상태로 보여줌
              minDate={new Date()} // 오늘 이전 날짜는 선택 불가
            />
          </div>
        )}
      </div>
    </>
  );
};

export default Input;
