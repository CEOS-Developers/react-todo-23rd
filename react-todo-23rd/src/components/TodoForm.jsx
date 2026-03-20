import { useState } from 'react';

function TodoForm({ onAdd }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (text) {
      onAdd(text);
      setInputValue('');
    }
  };

  return (
    <form className="flex gap-[8px]" onSubmit={handleSubmit}>
      <input
        type="text"
        className="flex-1 py-[12px] px-[16px] border border-border rounded-[12px] text-[14px] font-[inherit] outline-none transition-[border-color] duration-200 ease-[ease] bg-surface text-text focus:border-primary"
        placeholder="할 일을 입력하세요"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        required
      />
      <button
        type="submit"
        className="py-[12px] px-[20px] bg-primary text-primary-contrast border-none rounded-[12px] text-[14px] font-semibold font-[inherit] cursor-pointer transition-[background-color] duration-200 ease-[ease] shrink-0 hover:bg-primary-hover"
      >
        등록
      </button>
    </form>
  );
}

export default TodoForm;
