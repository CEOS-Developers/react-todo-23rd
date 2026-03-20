import { useState } from "react";
import Header from "../components/common/Header";
import TodoList from "../components/todo/TodoList";
import Input from "../components/common/Input";
import { formatDate } from "../utils/date";
import type { Todo as TodoType } from "../types/Todo";
import SideSection from "../components/todo/SideSection";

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
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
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
    <div className="bg-bg max-w-full mx-auto h-screen flex flex-col p-6 bg-bg font-sans">
      {/* 날짜 헤더: 현재 날짜 상태와 변경 함수 전달 */}
      <Header
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        todos={todos}
      />

      <div className="flex flex-r justify-between gap-4 flex-1 min-h-0">
        <div className="flex-1 max-w-274 flex flex-col min-h-0">
          {/* flex-1 min-h-0 추가 → 남은 공간 전부 차지 */}
          <div className="flex-1 min-h-0">
            <TodoList
              todos={todos}
              currentPageDate={selectedDate}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          </div>
          {/* shrink-0 → 항상 하단 고정 */}
          <div className="shrink-0">
            <Input onAddTodo={handleAddTodo} currentPageDate={selectedDate} />
          </div>
        </div>
        <div className="flex w-100 justify-center items-center ">
          <SideSection
            todos={todos}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
        </div>
      </div>
    </div>
  );
};

export default Todo;
