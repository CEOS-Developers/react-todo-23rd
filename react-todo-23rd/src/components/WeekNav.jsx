const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getWeekDates(offset) {
  const today = new Date();
  const dayOfWeek = today.getDay();
  const sunday = new Date(today);
  sunday.setDate(today.getDate() - dayOfWeek + offset * 7);

  const dates = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date(sunday);
    date.setDate(sunday.getDate() + i);
    dates.push(date);
  }
  return dates;
}

function WeekNav({ weekOffset, selectedDate, todos, onSelectDate, onChangeWeek }) {
  const weekDates = getWeekDates(weekOffset);
  const today = new Date();
  const selectedKey = formatDateKey(selectedDate);
  const todayKey = formatDateKey(today);

  return (
    <nav className="flex items-center gap-[8px]">
      <button
        className="bg-transparent border-none text-[16px] text-text-secondary cursor-pointer p-[8px] rounded-[8px] transition-[background-color] duration-200 ease-[ease] shrink-0 hover:bg-hover"
        aria-label="이전 주"
        onClick={() => onChangeWeek(-1)}
      >
        ◀
      </button>
      <ul className="flex flex-1 gap-[4px] list-none">
        {weekDates.map((date) => {
          const dateKey = formatDateKey(date);
          const todoCount = (todos[dateKey] || []).length;
          const isSelected = dateKey === selectedKey;
          const isToday = dateKey === todayKey;

          return (
            <li
              key={dateKey}
              className={[
                'flex-1 flex flex-col items-center gap-[4px] py-[10px] px-[4px] rounded-[12px] cursor-pointer',
                'transition-[background-color] duration-200 ease-[ease]',
                'max-[480px]:py-[8px] max-[480px]:px-[2px]',
                isSelected
                  ? 'bg-primary text-primary-contrast hover:bg-primary-hover'
                  : 'hover:bg-hover',
                isToday
                  ? "relative after:content-[''] after:w-[5px] after:h-[5px] after:bg-danger after:rounded-full after:absolute after:top-[4px] after:right-[8px]"
                  : '',
              ].join(' ')}
              onClick={() => onSelectDate(new Date(date))}
            >
              <span
                className={`text-[11px] font-medium max-[480px]:text-[10px] ${
                  isSelected ? 'text-text-tertiary' : 'text-text-secondary'
                }`}
              >
                {DAY_NAMES[date.getDay()]}
              </span>
              <span className="text-[16px] font-semibold max-[480px]:text-[14px]">
                {date.getDate()}
              </span>
              <span
                className={`text-[10px] font-medium min-h-[14px] ${
                  isSelected ? 'text-text-tertiary' : 'text-text-secondary'
                }`}
              >
                {todoCount > 0 ? `${todoCount}개` : ''}
              </span>
            </li>
          );
        })}
      </ul>
      <button
        className="bg-transparent border-none text-[16px] text-text-secondary cursor-pointer p-[8px] rounded-[8px] transition-[background-color] duration-200 ease-[ease] shrink-0 hover:bg-hover"
        aria-label="다음 주"
        onClick={() => onChangeWeek(1)}
      >
        ▶
      </button>
    </nav>
  );
}

export default WeekNav;
