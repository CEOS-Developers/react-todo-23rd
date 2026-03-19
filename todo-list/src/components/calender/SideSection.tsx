import DailyProgress from "./DailyProgress";
import type { Todo } from "../../types/Todo";
import ThemeToggle from "../common/ThemeToggle";
import { useState } from "react";

interface SideSectionProps {
  todos: Todo[];
  selectedDate: string;
  onDateChange: (date: string) => void;
}

const SideSection = ({ todos, selectedDate }: SideSectionProps) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);

    if (newTheme) {
      document.documentElement.setAttribute("data-theme", "blueberry");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  };
  return (
    <div className="flex flex-col gap-6 bg-container p-3 w-full h-full rounded-[30px]">
      {/* 1. 캘린더 (필요한 프롭스 전달) */}
      {/* <SideCalendar 
        todos={todos} 
        selectedDate={selectedDate} 
        onDateChange={onDateChange} 
      /> */}

      {/* 2. 진행률 */}
      <DailyProgress todos={todos} selectedDate={selectedDate} />

      <ThemeToggle isDarkMode={isDark} onToggle={toggleTheme} />
    </div>
  );
};

export default SideSection;
