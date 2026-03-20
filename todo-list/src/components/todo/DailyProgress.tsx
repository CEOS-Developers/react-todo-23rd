import { isVisibleOnDate } from "../../utils/date";
import type { Todo } from "../../types/Todo";

const DailyProgress = ({
  todos,
  selectedDate,
}: {
  todos: Todo[];
  selectedDate: string;
}) => {
  // 오늘 보여야 할 할 일들 필터링
  const dailyOnes = todos.filter((t) => isVisibleOnDate(t, selectedDate));
  const total = dailyOnes.filter(
    (t) => t.dueDate === selectedDate || t.dueDate === null,
  ).length;
  const completed = dailyOnes.filter((t) => {
    return (t.dueDate === selectedDate || t.dueDate === null) && t.completed;
  }).length;

  // 퍼센트 계산 (0으로 나누기 방지)
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  console.log("선택된 날짜:", selectedDate);
  console.log(
    "필터링된 목록:",
    dailyOnes.map((t) => t.dueDate),
  );

  return (
    <div className="bg-container p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className="text-sm font-bold text-text/70">
          오늘의 ToDo 진행률
        </span>
        <span className="text-md font-bold text-add px-3 rounded-full">
          {percentage}%
        </span>
      </div>

      {/* 진행바 (Gauge) */}
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-add transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,133,119,0.3)]"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <p className="text-[11px] text-text font-medium text-right">
        {completed} / {total} 완료
      </p>
    </div>
  );
};

export default DailyProgress;
