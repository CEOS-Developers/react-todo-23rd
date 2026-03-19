function Sidebar({ isOpen, onClose }) {
    return (
      <div
        className={`fixed left-0 top-0 z-50 h-full w-72 bg-white p-6 shadow-lg transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <button onClick={onClose} className="text-xl font-bold">
            x
          </button>
          
          </div>
  
        <h2 className="mb-8 text-2xl font-bold">Weekly Progress 📅</h2>
  
        <div className="space-y-5 text-base">
          <div>월 | 0개 완료</div>
          <div>화 | 0개 완료</div>
          <div>수 | 0개 완료</div>
          <div>목 | 0개 완료</div>
          <div>금 | 0개 완료</div>
          <div>토 | 0개 완료</div>
          <div>일 | 0개 완료</div>
        </div>
      </div>
    );
  }
  
  export default Sidebar;