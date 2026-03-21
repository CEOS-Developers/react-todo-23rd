import { useMemo, useState } from 'react';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import Sidebar from './components/Sidebar';
import { formatDateKey, isDateInCurrentWeek } from './utils/date';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleAddTodo = () => {
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
      date: formatDateKey(selectedDate)
    };

    setTodos((prev) => [...prev, newTodo]);
    setInputValue('');
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = useMemo(() => {
    const dateKey = formatDateKey(selectedDate);
    return todos.filter((todo) => todo.date === dateKey);
  }, [todos, selectedDate]);

  const todoCount = filteredTodos.length;
  const doneCount = filteredTodos.filter((todo) => todo.completed).length;

  const weeklyStats = useMemo(() => {
    const labels = ['월', '화', '수', '목', '금', '토', '일'];
    const today = new Date();

    const currentWeekTodos = todos.filter((todo) =>
      isDateInCurrentWeek(todo.date, today)
    );

    return labels.map((label, index) => {
      const count = currentWeekTodos.filter((todo) => {
        if (!todo.completed) return false;

        const day = new Date(todo.date).getDay();
        const convertedDay = day === 0 ? 6 : day - 1;

        return convertedDay === index;
      }).length;

      return { label, count };
    });
  }, [todos]);

  const todayDay = new Date().getDay();
  const todayIndex = todayDay === 0 ? 6 : todayDay - 1;

  return (
    <div className="min-h-screen bg-[#aec6db] px-4 py-6 text-stone-900">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        weeklyStats={weeklyStats}
        todayIndex={todayIndex}
      />

      <button onClick={() => setIsSidebarOpen(true)} className="text-3xl">
        ☰
      </button>

      <div className="mx-auto max-w-2xl">
        <Header
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />

        <TodoInput
          inputValue={inputValue}
          setInputValue={setInputValue}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          onAddTodo={handleAddTodo}
        />

        <div className="mt-3 flex justify-end gap-2 text-sm font-semibold">
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">
            Todo {todoCount}
          </span>
          <span className="rounded-full bg-white px-3 py-1 shadow-sm">
            Done {doneCount}
          </span>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggleTodo={handleToggleTodo}
          onDeleteTodo={handleDeleteTodo}
        />
      </div>
    </div>
  );
}

export default App;