export interface TodoItem {
  id: number;
  task: string;
  completed: boolean;
}

export interface TodoList {
  id: number;
  title: string;
  tasks: TodoItem[];
}
