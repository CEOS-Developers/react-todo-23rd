const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

function Header({ selectedDate, isDark, onToggleTheme }) {
  const y = selectedDate.getFullYear();
  const m = selectedDate.getMonth() + 1;
  const d = selectedDate.getDate();
  const day = DAY_NAMES[selectedDate.getDay()];
  const dateString = `${y}년 ${m}월 ${d}일 ${day}요일`;

  return (
    <header className="flex flex-col gap-[4px]">
      <div className="flex justify-between items-center">
        <h1 className="text-[32px] font-bold text-text max-[480px]:text-[28px]">
          ToDo
        </h1>
        <button
          className="bg-transparent border-none text-[24px] cursor-pointer p-[4px] rounded-[8px] transition-[background-color] duration-200 ease-[ease] leading-[1] hover:bg-hover"
          aria-label="다크모드 토글"
          onClick={onToggleTheme}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
      </div>
      <p className="text-[14px] text-text-secondary font-normal">{dateString}</p>
    </header>
  );
}

export default Header;
