import { isVisibleOnDate } from "../../utils/date";
import type { Todo } from "../../types/Todo";
import { useMemo } from "react";

const DailyProgress = ({
  todos,
  selectedDate,
}: {
  todos: Todo[];
  selectedDate: string;
}) => {
  const stats = useMemo(() => {
    const dailyOnes = todos.filter((t) => isVisibleOnDate(t, selectedDate));

    // 한 번 순회하면서 total, completed 동시에 카운트
    const { total, completed } = dailyOnes.reduce(
      (acc, t) => {
        const isRelevant = t.dueDate === selectedDate || t.dueDate === null;
        if (!isRelevant) return acc;
        return {
          total: acc.total + 1,
          completed: acc.completed + (t.completed ? 1 : 0),
        };
      },
      { total: 0, completed: 0 },
    );

    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, percentage };
  }, [todos, selectedDate]);

  return (
    <div className="bg-container p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className="text-sm font-bold text-text/70">
          오늘의 ToDo 진행률
        </span>
        <span className="text-md font-bold text-add px-3 rounded-full">
          {stats.percentage}%
        </span>
      </div>

      {/* 진행바 (Gauge) */}
      <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-add transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,133,119,0.3)]"
          style={{ width: `${stats.percentage}%` }}
        />
      </div>

      <p className="text-[11px] text-text font-medium text-right">
        {stats.completed} / {stats.total} 완료
      </p>
    </div>
  );
};

export default DailyProgress;
