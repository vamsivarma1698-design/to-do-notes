import { Injectable } from '@angular/core';
import { Note } from '../models/note.model';

@Injectable({
  providedIn: 'root'
})
export class NoteService {
  private notes: Note[] = [];

  getAllNotes(): Note[] {
    return this.notes;
  }

  addNote(note: Note) {
    this.notes.push(note);
  }

  deleteNote(id: number) {
    this.notes = this.notes.filter(n => n.id !== id);
  }
}
