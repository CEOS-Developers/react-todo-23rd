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

      <label className="cursor-pointer px-3 text-lg">
        📅
        <input
          type="date"
          value={getInputDateValue(selectedDate)}
          onChange={handleDateChange}
          className="hidden"
        />
      </label>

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