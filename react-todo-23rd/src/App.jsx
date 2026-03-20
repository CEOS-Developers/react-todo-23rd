import { useState, useEffect } from 'react';
import Header from './components/Header';
import WeekNav from './components/WeekNav';
import TodoSection from './components/TodoSection';

function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem('todos')) || {};
  } catch {
    return {};
  }
}

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weekOffset, setWeekOffset] = useState(0);
  const [todos, setTodos] = useState(loadTodos);
  const [isDark, setIsDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    document.body.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const dateKey = formatDateKey(selectedDate);
  const currentTodos = todos[dateKey] || [];

  const addTodo = (text) => {
    setTodos((prev) => ({
      ...prev,
      [dateKey]: [...(prev[dateKey] || []), { text, done: false }],
    }));
  };

  const toggleTodo = (index) => {
    setTodos((prev) => {
      const updated = [...prev[dateKey]];
      updated[index] = { ...updated[index], done: !updated[index].done };
      return { ...prev, [dateKey]: updated };
    });
  };

  const deleteTodo = (index) => {
    setTodos((prev) => {
      const updated = prev[dateKey].filter((_, i) => i !== index);
      const next = { ...prev };
      if (updated.length === 0) {
        delete next[dateKey];
      } else {
        next[dateKey] = updated;
      }
      return next;
    });
  };

  const handleChangeWeek = (direction) => {
    setWeekOffset((prev) => prev + direction);
  };

  return (
    <main className="w-full max-w-[480px] flex flex-col gap-[24px]">
      <Header
        selectedDate={selectedDate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
      <WeekNav
        weekOffset={weekOffset}
        selectedDate={selectedDate}
        todos={todos}
        onSelectDate={setSelectedDate}
        onChangeWeek={handleChangeWeek}
      />
      <TodoSection
        todos={currentTodos}
        onAdd={addTodo}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </main>
  );
}

export default App;
