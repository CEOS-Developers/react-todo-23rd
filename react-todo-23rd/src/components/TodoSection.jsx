import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

function TodoSection({ todos, onAdd, onToggle, onDelete }) {
  return (
    <section className="flex flex-col gap-[16px]">
      <div className="flex items-center gap-[12px]">
        <span className="min-w-[87px] text-[18px] font-semibold text-danger">
          미완료 {todos.filter((t) => !t.done).length}개
        </span>
        <span className="min-w-[18px] text-center text-[14px] text-text-secondary">|</span>
        <span className="min-w-[87px] text-[18px] font-semibold text-text-secondary">
          완료 {todos.filter((t) => t.done).length}개
        </span>
      </div>

      <TodoForm onAdd={onAdd} />

      <ul className="flex flex-col gap-[8px] list-none">
        {todos.length === 0 ? (
          <li className="text-center py-[40px] text-text-secondary text-[14px]">
            할 일이 없습니다
          </li>
        ) : (
          todos.map((todo, index) => (
            <TodoItem
              key={index}
              todo={todo}
              index={index}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))
        )}
      </ul>
    </section>
  );
}

export default TodoSection;
