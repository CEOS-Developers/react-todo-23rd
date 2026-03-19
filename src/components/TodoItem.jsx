function TodoItem({ todo }) {
    return (
      <div className="flex items-center justify-between rounded-2xl bg-yellow-300 px-4 py-3 shadow">
        <div className="flex items-center gap-3">
          <input type="checkbox" className="h-5 w-5" />
          <span className="text-base">{todo.text}</span>
        </div>
  
        <button className="rounded-lg bg-stone-800 px-3 py-1 text-white">
          삭제
        </button>
      </div>
    );
  }
  
  export default TodoItem;