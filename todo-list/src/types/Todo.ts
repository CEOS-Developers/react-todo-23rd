export type Todo = {
  id: number;
  todo: string;
  completed: boolean;
  createdAt: string;
  isImportant: boolean;
  dueDate: string | null;
};
