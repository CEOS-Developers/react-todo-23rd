import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import type { Todo } from "../../types/Todo";
import { formatDateToISO } from "../../types/date";

interface InputProps {
  onAddTodo: (updatedTodos: Todo[]) => void;
  currentPageDate: string; // 현재 보고 있는 페이지 날짜 전달받음
}

const Input = ({ onAddTodo, currentPageDate }: InputProps) => {
  const [todoText, setTodoText] = useState("");
  const [isImportant, setIsImportant] = useState(false);
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowDatePicker(!showDatePicker);
  };

  const handleSubmit = () => {
    if (!todoText.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      todo: todoText,
      isImportant: false,
      createdAt: currentPageDate,
      dueDate: dueDate ? formatDateToISO(dueDate) : null,
      completed: false,
    };

    const savedTodos: Todo[] = JSON.parse(
      localStorage.getItem("todos") || "[]",
    );
    const updatedTodos = [newTodo, ...savedTodos];

    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    onAddTodo(updatedTodos);

    // Reset
    setTodoText("");
    setIsImportant(false);
    setDueDate(null);
    setShowDatePicker(false);
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="w-full mx-auto px-4 py-1 bg-container rounded-full shadow-sm focus-within:ring focus-within:ring-[1.5px] focus-within:ring-accent flex items-center gap-3">
        <button
          onClick={() => setIsImportant(!isImportant)}
          className={`text-xl transition-colors ${isImportant ? "text-add" : "text-gray-300"}`}
        >
          {isImportant ? "★" : "☆"}
        </button>

        <input
          type="text"
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          className="flex-1 bg-transparent text-text focus:outline-none py-2"
          placeholder="오늘의 할 일은?"
        />

        <button
          onClick={handleSubmit}
          onContextMenu={handleContextMenu}
          className="bg-add text-white px-4 py-1 rounded-full text-sm hover:bg-add-hover transition-colors"
        >
          등록
        </button>
      </div>

      {showDatePicker && (
        <div className="flex flex-col items-center p-3 bg-white rounded-2xl shadow-xl animate-in fade-in slide-in-from-top-2 z-10">
          <p className="text-[11px] font-bold text-text mb-2">마감 기한 선택</p>
          <DatePicker
            selected={dueDate}
            onChange={(date: Date | null) => setDueDate(date)}
            inline
            minDate={new Date()}
          />
        </div>
      )}
    </div>
  );
};

export default Input;
