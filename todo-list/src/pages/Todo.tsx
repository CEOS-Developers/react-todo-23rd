import { useState } from "react";
import Header from "../components/common/Header";
import TodoList from "../components/todo/TodoList";
import Input from "../components/common/Input";
import { formatDate } from "../types/date";
import type { Todo as TodoType } from "../types/Todo";

const Todo = () => {
  const [selectedDate, setSelectedDate] = useState<string>(
    formatDate(new Date()),
  );

  const [todos, setTodos] = useState<TodoType[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  //   핸들러
  const handleAddTodo = (updatedTodos: TodoType[]) => {
    setTodos(updatedTodos);
  };

  const handleToggleTodo = (id: number) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t,
    );
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
  };

  const handleDeleteTodo = (id: number) => {
    const updated = todos.filter((t) => t.id !== id);
    setTodos(updated);
    localStorage.setItem("todos", JSON.stringify(updated));
  };

  return (
    <div className="bg-bg max-w-full mx-auto min-h-screen flex flex-col p-6 bg-bg font-sans">
      {/* 날짜 헤더: 현재 날짜 상태와 변경 함수 전달 */}
      <Header selectedDate={selectedDate} onDateChange={setSelectedDate} />

      <div className="flex-1 overflow-y-auto mb-6 custom-scrollbar">
        <TodoList
          todos={todos}
          currentPageDate={selectedDate}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
        <Input onAddTodo={handleAddTodo} currentPageDate={selectedDate} />
      </div>
    </div>
  );
};

export default Todo;
