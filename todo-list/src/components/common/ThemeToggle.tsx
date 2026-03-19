interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

const ThemeToggle = ({ isDarkMode, onToggle }: ThemeToggleProps) => {
  return (
    <div className="bg-white p-5 rounded-[30px] shadow-sm flex items-center justify-between mt-auto">
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-add uppercase tracking-wider">
          Theme
        </span>
        <span className="text-xs font-bold text-text/60">
          {isDarkMode ? "블루베리 테마" : "피치 테마"}
        </span>
      </div>

      {/* 🍑 토글 스위치 */}
      <button
        onClick={onToggle}
        className={`w-14 h-8 rounded-full p-1 transition-colors duration-500 relative flex items-center ${
          isDarkMode ? "bg-[#B2E2D2]" : "bg-accent"
        }`}
      >
        {/* 스위치 핸들 */}
        <div
          className={`w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-500 flex items-center justify-center ${
            isDarkMode ? "translate-x-6" : "translate-x-0"
          }`}
        >
          {/* 아이콘 살짝 추가 (선택) */}
          <span className="text-[10px]">{isDarkMode ? "🌿" : "🍑"}</span>
        </div>
      </button>
    </div>
  );
};

export default ThemeToggle;
