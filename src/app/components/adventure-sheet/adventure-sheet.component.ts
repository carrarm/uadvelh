import { Component, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { MatFormField, MatInput } from '@angular/material/input';
import { AdventureStateService } from '@core/services/adventure-state.service';
import { NoteService } from '@core/services/note.service';

@Component({
  imports: [FormsModule, MatFormField, MatInput],
  selector: 'uav-adventure-sheet',
  styleUrl: './adventure-sheet.component.scss',
  templateUrl: './adventure-sheet.component.html',
})
export class AdventureSheetComponent {
  private readonly adventureState = inject(AdventureStateService);
  private readonly noteService = inject(NoteService);

  protected readonly currentParagraph = this.adventureState.paragraph;
  protected readonly activeNote = this.adventureState.pinnedNote;

  protected updateNoteContent(content: string): void {
    this.noteService.updateNote({ ...this.activeNote(), content });
  }
}
