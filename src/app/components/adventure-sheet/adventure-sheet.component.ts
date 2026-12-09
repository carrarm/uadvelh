import { Component, computed, inject, linkedSignal, signal } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { MatFormField, MatInput } from '@angular/material/input';
import { AdventureStateService } from '@core/services/adventure-state.service';
import { NoteService } from '@core/services/note.service';
import { ConfigStateService } from '@core/services/config-state.service';
import { NgTemplateOutlet } from '@angular/common';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [
    FormsModule,
    MatFormField,
    MatInput,
    NgTemplateOutlet,
    MatIconButton,
    MatIcon,
  ],
  selector: 'uav-adventure-sheet',
  styleUrl: './adventure-sheet.component.scss',
  templateUrl: './adventure-sheet.component.html',
})
export class AdventureSheetComponent {
  private readonly adventureState = inject(AdventureStateService);
  private readonly configState = inject(ConfigStateService);
  private readonly noteService = inject(NoteService);

  protected readonly activeNote = this.adventureState.pinnedNote;
  protected readonly currentParagraph = this.adventureState.paragraph;
  protected readonly smallScreen = this.configState.mobileDisplay;

  protected readonly xsmallScreen = computed(() => this.configState.screenSize() < 570);

  protected readonly sheetExpanded = linkedSignal(
    () => !this.configState.mobileDisplay()
  );

  protected updateNoteContent(content: string): void {
    this.noteService.updateNote({ ...this.activeNote(), content });
  }
}
