import { inject, Service } from '@angular/core';
import { AdventureStateService } from '@core/services/adventure-state.service';
import { Note } from '@core/data/note';

@Service()
export class NoteService {
  private readonly adventureState = inject(AdventureStateService);

  public updateNote(note: Note): void {
    this.adventureState.notes.update((currentNotes) => {
      const otherNotes = currentNotes.filter(
        (currentNote) => currentNote.title !== note.title
      );
      return [...otherNotes, { ...note }];
    });
  }

  public pinNote(note: Note): void {
    this.adventureState.notes.update((currentNotes) => {
      const otherNotes = currentNotes
        .filter((currentNote) => currentNote.title !== note.title)
        .map((n) => ({ ...n, pinned: false }));
      return [...otherNotes, { ...note, pinned: true }];
    });
  }

  public deleteNote(note: Note): void {
    this.adventureState.notes.update((currentNotes) =>
      currentNotes.filter((currentNote) => currentNote.title !== note.title)
    );
  }

  public createNote(note: Note): void {
    this.adventureState.notes.update((currentNotes) => [...currentNotes, note]);
  }
}
