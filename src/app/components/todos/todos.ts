import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { TodoList, TodoItem } from '../../models/todo.model';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todos.html',
  styleUrls: ['./todos.css']
})
export class TodosComponent {
  todoLists: TodoList[] = [];
  listTitle = '';
  taskText = '';

  constructor(private todoService: TodoService) {
    this.todoLists = this.todoService.getAllTodos();
  }

  addTodoList() {
    if (!this.listTitle) return;
    const newList: TodoList = {
      id: Date.now(),
      title: this.listTitle,
      tasks: []
    };
    this.todoService.addTodoList(newList);
    this.todoLists = this.todoService.getAllTodos();
    this.listTitle = '';
  }

  addTask(listId: number) {
    if (!this.taskText) return;
    const list = this.todoLists.find(l => l.id === listId);
    if (list) {
      const newTask: TodoItem = { id: Date.now(), task: this.taskText, completed: false };
      list.tasks.push(newTask);
      this.taskText = '';
    }
  }

  deleteList(listId: number) {
    this.todoService.deleteTodoList(listId);
    this.todoLists = this.todoService.getAllTodos();
  }
}
