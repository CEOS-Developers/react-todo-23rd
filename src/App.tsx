import { useEffect, useState } from "react";
import Header from "./components/header";
import TodoInput from "./components/todoInput";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("my_todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("my_todos", JSON.stringify(todos));
  }, [todos]);

  const activeCount = todos.filter((todo) => !todo.completed).length;
  // 투두 추가하는 함수
  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };
  return (
    <main className="flex flex-col items-center gap-5">
      <Header />
      <TodoInput count={activeCount} onAdd={handleAddTodo} />
    </main>
  );
}

export default App;
