import { useState } from "react";
import { formatDate, isVisibleOnDate } from "../../types/date";
import type { Todo } from "../../types/Todo";

interface HeaderProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  todos: Todo[];
}

const Header = ({ selectedDate, onDateChange, todos }: HeaderProps) => {
  const [prevDate, setPrevDate] = useState(selectedDate);
  const todayStr = formatDate(new Date());
  const currentMonth = parseInt(selectedDate.split("-")[1], 10);

  const getWeekDays = () => {
    const days = [];
    // 현재 선택된 날짜 문자열을 Date 객체로 변환
    const current = new Date(selectedDate);

    // -3일부터 +3일까지 반복문
    for (let i = -3; i <= 3; i++) {
      const date = new Date(current);
      date.setDate(current.getDate() + i);
      const fullDate = formatDate(date);

      // 2. 해당 날짜에 완료되지 않은 할 일이 있는지 체크
      const hasUnfinishedTodo = todos.some(
        (t) => isVisibleOnDate(t, fullDate) && !t.completed,
      );

      days.push({
        fullDate,
        dayName: ["일", "월", "화", "수", "목", "금", "토"][date.getDay()],
        dateNum: date.getDate(),
        isTarget: i === 0,
        isToday: fullDate === todayStr, // 3. 오늘인지 여부
        hasUnfinishedTodo, // 4. 할 일 남았는지 여부
      });
    }
    return days;
  };

  const weekDays = getWeekDays();

  const handleDateChange = (newDate: string) => {
    if (newDate === selectedDate) return;
    setPrevDate(selectedDate); // 현재 날짜를 '이전 날짜'로 저장
    onDateChange(newDate); // 부모에게 새 날짜 알림
  };

  //   오늘로 돌아가기
  const goToToday = () => {
    if (selectedDate === todayStr) return; // 이미 오늘이면 무시
    setPrevDate(selectedDate);
    onDateChange(todayStr);
  };
  const isSelectedToday = selectedDate === todayStr;

  // 2. 방향 결정: 새 날짜가 이전 날짜보다 크면 '미래(왼쪽으로 밀기)'
  const directionClass =
    selectedDate > prevDate ? "animate-slide-left" : "animate-slide-right";

  return (
    <header className="flex flex-col gap-6 overflow-hidden text-2xl text-text font-bold ">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-baseline gap-2">
          <h1 className="text-2xl text-text font-black italic tracking-tight">
            Todo
          </h1>
          <span className="text-sm font-bold text-add opacity-80">
            {currentMonth}월
          </span>
        </div>

        <button
          onClick={goToToday}
          className={`text-[10px] font-bold px-3 py-1 rounded-full transition-all duration-300
            ${
              isSelectedToday
                ? "bg-text/5 text-text/30 cursor-default"
                : "bg-add/10 text-add hover:bg-add hover:text-white shadow-sm active:scale-95"
            }`}
        >
          오늘로 돌아가기
        </button>
      </div>{" "}
      <div className="bg-container/50 rounded-full p-2 overflow-hidden mb-4">
        <div
          key={selectedDate}
          className={`flex justify-around items-center ${directionClass}`}
        >
          {weekDays.map((day) => (
            <button
              key={day.fullDate}
              onClick={() => handleDateChange(day.fullDate)}
              className={`flex flex-col items-center gap-1 transition-all duration-300
                ${day.isTarget ? "scale-105 opacity-100" : "scale-90 opacity-40"}`}
            >
              <span
                className={`text-[10px] font-bold ${day.isTarget ? "text-add" : "text-text/60"}`}
              >
                {day.dayName}
              </span>

              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full text-text text-sm
                                    ${day.isTarget && " bg-add text-container  "}
                ${day.isToday && " bg-accent text-container  "}                `}
              >
                {day.dateNum}
                {/* 5. 할 일이 남아있으면 하단에 동그라미 */}
                {day.hasUnfinishedTodo && (
                  <div
                    className={`absolute top-5 w-1.5 h-1.5 rounded-full ${
                      day.isTarget ? "bg-white" : "bg-add"
                    }`}
                  />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
