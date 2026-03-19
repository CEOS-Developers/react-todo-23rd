import { useState } from 'react';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import { formatDateKey } from './utils/date';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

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

  return (
    <div className="min-h-screen bg-sky-100 px-4 py-6 text-stone-900">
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
      </div>
    </div>
  );
}

export default App;