import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotesComponent } from '../notes/notes';
import { TodosComponent } from '../todos/todos';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NotesComponent, TodosComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {}
