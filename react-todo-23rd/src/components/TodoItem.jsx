function TodoItem({ todo, index, onToggle, onDelete }) {
  return (
    <li
      className={`flex items-center gap-[12px] py-[14px] px-[16px] bg-surface rounded-[12px] transition-[opacity] duration-200 ease-[ease] ${
        todo.done ? 'opacity-50' : ''
      }`}
    >
      <button
        className={[
          'w-[22px] h-[22px] rounded-full cursor-pointer shrink-0 flex items-center justify-center transition-all duration-200 ease-[ease] p-0',
          todo.done
            ? 'bg-primary border-[2px] border-primary after:content-["✓"] after:text-primary-contrast after:text-[12px] after:font-bold'
            : 'bg-transparent border-[2px] border-border-strong hover:border-primary',
        ].join(' ')}
        aria-label="완료 토글"
        onClick={() => onToggle(index)}
      />
      <span
        className={`flex-1 text-[14px] font-normal break-words ${
          todo.done ? 'line-through text-text-secondary' : 'text-text'
        }`}
      >
        {todo.text}
      </span>
      <button
        className="bg-transparent border-none text-[18px] text-border-strong cursor-pointer p-[4px] leading-[1] transition-[color] duration-200 ease-[ease] hover:text-danger"
        aria-label="삭제"
        onClick={() => onDelete(index)}
      >
        &times;
      </button>
    </li>
  );
}

export default TodoItem;
