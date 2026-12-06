import { Component, inject } from '@angular/core';
import { CardComponent } from '@components/common/card/card.component';
import { MatIcon } from '@angular/material/icon';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { DisciplineEditorComponent } from '@pages/adventurer/discipline-panel/discipline-editor/discipline-editor.component';

@Component({
  imports: [CardComponent, MatIcon, DisciplineListComponent, MatButton],
  selector: 'uav-discipline-panel',
  styleUrl: './discipline-panel.component.scss',
  templateUrl: './discipline-panel.component.html',
})
export class DisciplinePanelComponent {
  private readonly dialog = inject(MatDialog);

  protected openEditor(): void {
    this.dialog.open(DisciplineEditorComponent);
  }
}
