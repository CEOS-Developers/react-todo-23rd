import type { Todo } from "../../types/Todo";

type TodoItemProps = Todo & {
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

const dueDateStyle =
  "text-sm border-[1.5px] border-bg-add rounded px-1 text-add";

const TodoItem = (props: TodoItemProps) => {
  return (
    <div
      className={`flex flex-row items-center gap-3 p-2 ${props.completed ? "opacity-50" : ""}`}
    >
      <button
        onClick={() => props.onToggle(props.id)}
        className={`w-6 h-6 rounded-sm border-2 border-accent
           ${props.completed ? "bg-accent text-white" : "bg-white"}`}
      >
        {props.completed ? "" : ""}
      </button>

      <h2 className={`flex-1 ${props.completed ? "line-through" : ""}`}>
        {props.todo}
      </h2>

      {props.dueDate && <p className={dueDateStyle}>{props.dueDate}</p>}
      {props.isImportant && <p className="text-add text-2xl ">★</p>}

      <button
        onClick={() => props.onDelete(props.id)}
        className="bg-delete text-white px-2 py-1 rounded text-xs hover:bg-delete-hover"
      >
        삭제
      </button>
    </div>
  );
};

export default TodoItem;
