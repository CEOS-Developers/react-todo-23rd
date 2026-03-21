import { formatDate, moveDate } from '../utils/date';

function Header({ selectedDate, setSelectedDate }) {
  const handleMoveDate = (diff) => {
    setSelectedDate(moveDate(selectedDate, diff));
  };

  return (
    <div className="mt-2 text-center">
      <h1 className="mb-6 text-3xl font-bold">To Do</h1>

      <div className="mb-8 flex items-center justify-center gap-6 text-xl font-semibold">
        <button onClick={() => handleMoveDate(-7)}>◀◀</button>
        <button onClick={() => handleMoveDate(-1)}>◀</button>
        <span>{formatDate(selectedDate)}</span>
        <button onClick={() => handleMoveDate(1)}>▶</button>
        <button onClick={() => handleMoveDate(7)}>▶▶</button>
      </div>
    </div>
  );
}

export default Header;