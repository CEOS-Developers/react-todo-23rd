import { useState } from "react";

interface TodoInputProps {
  count: number;
  onAdd: (text: string) => void;
}

export default function TodoInput({ count, onAdd }: TodoInputProps) {
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    if (inputValue.trim() === "") return; // 빈칸 방지
    onAdd(inputValue);
    setInputValue("");
  };

  return (
    <>
      <div className="flex justify-center items-center bg-white w-80 rounded-2xl px-4 py-3 gap-2">
        <input
          type="text"
          placeholder="오늘의 할일을 적어주세요!"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="flex-1 outline-none"
        />
        <span>{count}개</span>
        <button
          onClick={handleSubmit}
          className="bg-bg-yellow px-2 py-1 rounded-lg"
        >
          등록
        </button>
      </div>
    </>
  );
}
