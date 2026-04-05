import { useState } from "react";

export default function Header() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const moveDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate);

    if (direction === "prev") {
      newDate.setDate(newDate.getDate() - 1); // 이전
    } else {
      newDate.setDate(newDate.getDate() + 1); // 다음
    }
    setCurrentDate(newDate);
  };

  return (
    <header className="text-text-brown flex flex-col items-center pt-15 gap-7">
      <h1 className="text-4xl font-semibold">To Do</h1>
      <div className="text-3xl flex gap-2">
        <button onClick={() => moveDate("prev")}>◀</button>
        <span>{currentDate.toLocaleDateString()}</span>
        <button onClick={() => moveDate("next")}>▶</button>
      </div>
    </header>
  );
}
