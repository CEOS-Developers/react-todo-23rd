interface HeaderProps {
  currentDate: Date;
  moveDate: (direction: "prev" | "next") => void;
}

export default function Header({ currentDate, moveDate }: HeaderProps) {
  const displayDate = currentDate.toLocaleDateString();

  return (
    <header className="text-text-brown flex flex-col items-center pt-15 gap-7">
      <h1 className="text-4xl font-semibold">To Do</h1>
      <div className="text-3xl flex gap-2">
        <button onClick={() => moveDate("prev")}>◀</button>
        <span>{displayDate}</span>
        <button onClick={() => moveDate("next")}>▶</button>
      </div>
    </header>
  );
}
