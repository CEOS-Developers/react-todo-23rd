import { useState } from "react";
import Input from "../components/common/Input";
import TodoList from "../components/todo/TodoList";
import type { Todo as TodoType } from "../types/Todo";

const Todo = () => {
  const [todos, setTodos] = useState<TodoType[]>(() => {
    // 이 함수는 컴포넌트가 처음 생성될 때 딱 한 번만 실행됩니다.
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  // 2. 데이터 변경 시 저장 함수 (그대로 유지)
  const saveAndSetTodos = (newTodos: TodoType[]) => {
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };

  // 3. 할 일 추가
  const handleAddTodo = (updatedTodos: TodoType[]) => {
    setTodos(updatedTodos);
  };

  // 할 일 삭제/수정 (TodoList에 전달)
  const handleToggleTodo = (id: number) => {
    const updated = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t,
    );
    saveAndSetTodos(updated);
  };

  const handleDeleteTodo = (id: number) => {
    const updated = todos.filter((t) => t.id !== id);
    saveAndSetTodos(updated);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col p-6 bg-bg">
      <h1 className="text-3xl font-bold text-text mb-8">Todo List</h1>

      {/* 리스트 영역 */}
      <div className="flex-1 overflow-y-auto mb-4">
        <TodoList
          todos={todos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      </div>

      {/* 입력 영역 */}
      <Input onAddTodo={handleAddTodo} />
    </div>
  );
};

export default Todo;
