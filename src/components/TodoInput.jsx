import { getInputDateValue } from '../utils/date';

function TodoInput({
  inputValue,
  setInputValue,
  selectedDate,
  setSelectedDate,
  onAddTodo
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onAddTodo();
    }
  };

  const handleDateChange = (e) => {
    setSelectedDate(new Date(e.target.value));
  };

  return (
    <div className="flex items-center overflow-hidden rounded-2xl bg-white shadow-md">
      <input
        type="text"
        placeholder="오늘의 할 일을 적어주세요!"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 px-4 py-3 outline-none"
      />

      <div className="relative flex items-center justify-center px-3">
        <span className="pointer-events-none text-lg">🗓️</span>
        <input
          type="date"
          value={getInputDateValue(selectedDate)}
          onChange={handleDateChange}
          className="absolute left-0 top-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>

      <button
        onClick={onAddTodo}
        className="mx-2 rounded-xl bg-yellow-400 px-4 py-2 font-semibold"
      >
        등록
      </button>
    </div>
  );
}

export default TodoInput;