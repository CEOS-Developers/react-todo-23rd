function Sidebar({ isOpen, onClose, weeklyStats, todayIndex }) {
  return (
    <div
      className={`fixed left-0 top-0 z-50 h-full w-72 bg-white p-6 shadow-lg transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="mb-6">
        <button onClick={onClose} className="text-xl font-bold">
          x
        </button>
      </div>

      <h2 className="mb-8 text-3xl font-bold">Weekly Progress 📅</h2>

      <div className="space-y-3 text-sm">
        {weeklyStats.map((item, index) => (
          <div key={item.label}>
            {index === todayIndex
              ? `Today(${item.label}) | ${item.count}개 완료`
              : `${item.label} | ${item.count}개 완료`}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;