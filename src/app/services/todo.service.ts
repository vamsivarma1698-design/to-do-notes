import { Injectable } from '@angular/core';
import { TodoList } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todoLists: TodoList[] = [];

  getAllTodos(): TodoList[] {
    return this.todoLists;
  }

  addTodoList(list: TodoList) {
    this.todoLists.push(list);
  }

  deleteTodoList(id: number) {
    this.todoLists = this.todoLists.filter(l => l.id !== id);
  }
}
