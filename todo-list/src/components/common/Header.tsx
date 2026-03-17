import { formatDate } from "../../types/date";

interface HeaderProps {
  selectedDate: string; // "YYYY-MM-DD"
  onDateChange: (date: string) => void;
}

const Header = ({ selectedDate, onDateChange }: HeaderProps) => {
  // 날짜 변경 함수
  const moveDate = (offset: number) => {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + offset);
    onDateChange(formatDate(current));
  };

  const isToday = formatDate(new Date()) === selectedDate;

  return (
    <header className="absolute top-4 left-6 right-6 flex flex-row gap-4 items-center justify-around bg-container rounded-full">
      <h1 className="text-xl font-bold text-text">To Do</h1>
      <div className="flex items-center  justify-around p-2 gap-x-4 rounded-2xl ">
        <button
          onClick={() => moveDate(-1)}
          className="p-2 hover:text-text/100 rounded-xl transition-colors text-text/50"
        >
          ◀
        </button>

        <div className="flex flex-col items-center">
          <span className="text-lg font-bold text-text tracking-tighter">
            {selectedDate.replace(/-/g, ". ")}
          </span>
        </div>

        <button
          onClick={() => moveDate(1)}
          className="p-2 hover:text-text/100 rounded-xl transition-colors text-text/50"
        >
          ▶
        </button>
      </div>
      <p
        className={
          "flex px-2 w-fit h-fit rounded-full text-sm font-bold items-center " +
          (isToday
            ? " bg-accent text-text"
            : " bg-transparent text-transparent")
        }
      >
        TODAY
      </p>
    </header>
  );
};

export default Header;
