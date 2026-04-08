import { useEffect, useState } from "react";
import Header from "./components/header";
import TodoInput from "./components/todoInput";
import TodoList from "./components/todoList";

export interface Todo {
  id: number;
  text: string;
  isCompleted: boolean;
  date: string;
}

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("my_todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("my_todos", JSON.stringify(todos));
  }, [todos]);

  const dateKey = currentDate.toISOString().split("T")[0];

  const filteredTodos = todos.filter((todo) => todo.date === dateKey);

  const activeCount = filteredTodos.filter((t) => !t.isCompleted).length;

  // 날짜 변경 함수
  const handleMoveDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate);
    direction === "prev"
      ? newDate.setDate(newDate.getDate() - 1)
      : newDate.setDate(newDate.getDate() + 1);
    setCurrentDate(newDate);
  };

  // 투두 추가하는 함수
  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      isCompleted: false,
      date: dateKey,
    };
    setTodos([...todos, newTodo]);
  };

  // 투두 완료상태 변경 함수
  const handleToggleTodo = (id: number) => {
    const newTodos = todos.map(
      (todo) =>
        todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted } // id가 같으면 완료 상태 반전
          : todo // 다르면 그대로 유지
    );
    setTodos(newTodos);
  };

  // 투두 삭제 함수
  const handleDeleteTodo = (id: number) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  // 렌더링
  return (
    <main className="flex flex-col items-center gap-5">
      <Header currentDate={currentDate} moveDate={handleMoveDate} />
      <TodoInput count={activeCount} onAdd={handleAddTodo} />
      <TodoList
        todos={filteredTodos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
      />
    </main>
  );
}

export default App;
