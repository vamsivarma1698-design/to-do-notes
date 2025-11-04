import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NoteService } from '../../services/note.service';
import { Note } from '../../models/note.model';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notes.html',
  styleUrls: ['./notes.css']
})
export class NotesComponent {
  notes: Note[] = [];
  noteTitle = '';
  noteContent = '';

  constructor(private noteService: NoteService) {
    this.notes = this.noteService.getAllNotes();
  }

  addNote() {
    if (!this.noteTitle || !this.noteContent) return;
    const newNote: Note = {
      id: Date.now(),
      title: this.noteTitle,
      content: this.noteContent,
      createdAt: new Date()
    };
    this.noteService.addNote(newNote);
    this.notes = this.noteService.getAllNotes();
    console.log("this.notes ",this.notes );
    
    this.noteTitle = '';
    this.noteContent = '';
  }

  deleteNote(id: number) {
    this.noteService.deleteNote(id);
    this.notes = this.noteService.getAllNotes();
  }
}
