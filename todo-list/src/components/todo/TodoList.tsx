import { useState, useEffect } from "react";
import TodoItem from "./TodoItem";
import type { Todo } from "../../types/Todo";

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      todo: "피그마 시안대로 UI 만들기",
      completed: false,
      isImportant: true, // 분홍색 영역에 떠야 함!
    },
    {
      id: 2,
      todo: "리액트 로직 구현하기",
      completed: true,
      dueDate: "3/20", // 날짜가 표시되어야 함!
    },
    {
      id: 3,
      todo: "맛있는 저녁 먹기",
      completed: false,
    },
  ]);

  useEffect(() => {
    localStorage.setItem("dosa-todos", JSON.stringify(todos));
  }, [todos]);

  const handleToggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : (todo as Todo),
      ),
    );
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div className="flex flex-col gap-2 p-4">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          {...todo} // 타입이 일치하므로 안전하게 전개 가능!
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
