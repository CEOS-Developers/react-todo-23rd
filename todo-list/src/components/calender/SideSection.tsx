import DailyProgress from "./DailyProgress";
import type { Todo } from "../../types/Todo";
import ThemeToggle from "../common/ThemeToggle";
import { useState, useEffect } from "react";

interface SideSectionProps {
  todos: Todo[];
  selectedDate: string;
  onDateChange: (date: string) => void;
}

const SideSection = ({ todos, selectedDate }: SideSectionProps) => {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("todo-theme");
    return savedTheme ? savedTheme : "peach"; // 기본값은 피치
  });
  // 2. 테마가 바뀔 때마다 실행: HTML 속성 변경 + 로컬 스토리지 저장
  useEffect(() => {
    if (theme === "blueberry") {
      document.documentElement.setAttribute("data-theme", "blueberry");
    } else if (theme === "mint") {
      document.documentElement.setAttribute("data-theme", "mint");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    // 브라우저에 테마 고정 저장!
    localStorage.setItem("todo-theme", theme);
  }, [theme]);

  // 3. 테마 전환 함수 (예: 버튼 누를 때마다 순환하거나 특정 테마로 변경)
  const toggleTheme = () => {
    setTheme((prev) => (prev === "peach" ? "blueberry" : "peach"));
  };

  return (
    <div className="flex flex-col gap-6 bg-container p-3 w-full h-full rounded-[30px]">
      <DailyProgress todos={todos} selectedDate={selectedDate} />

      <ThemeToggle isDarkMode={theme === "blueberry"} onToggle={toggleTheme} />
    </div>
  );
};

export default SideSection;
