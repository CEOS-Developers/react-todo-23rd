export type TodoBase = {
  id: number;
  todo: string;
  completed: boolean;
};

// TodoItemProps에서 썼던 구조와 맞춤
export type Todo =
  | (TodoBase & { isImportant: true; dueDate?: never })
  | (TodoBase & { isImportant?: never; dueDate: string })
  | (TodoBase & { isImportant?: never; dueDate?: never });
