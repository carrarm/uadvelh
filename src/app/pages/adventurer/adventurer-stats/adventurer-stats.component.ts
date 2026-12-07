import { Component, effect, inject, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatDivider } from '@angular/material/list';
import { MatButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';

import { getAdventurerTitle, getLordTitle } from '@core/data/disciplines';
import { AdventurerService } from '@core/services/adventurer.service';
import { AdventurerStateService } from '@core/services/adventurer-state.service';
import { CardComponent } from '@components/common/card/card.component';
import { StatCardComponent } from '@components/stat-card/stat-card.component';
import { AdventurerStatsEditorComponent } from '@pages/adventurer/adventurer-stats/adventurer-stats-editor/adventurer-stats-editor.component';

@Component({
  selector: 'uav-adventurer-stats',
  imports: [CardComponent, MatIcon, StatCardComponent, MatDivider, MatButton],
  templateUrl: './adventurer-stats.component.html',
  styleUrl: './adventurer-stats.component.scss',
})
export class AdventurerStatsComponent {
  private readonly adventurerService = inject(AdventurerService);
  private readonly dialog = inject(MatDialog);

  protected readonly adventurerState = inject(AdventurerStateService);

  protected readonly adventurerTitle = signal('');
  protected readonly lordTitle = signal(getLordTitle(0));

  constructor() {
    effect(() => {
      const disciplines = this.adventurerService.disciplines.getValue();
      this.adventurerTitle.set(getAdventurerTitle(disciplines.length, 0));
    });
  }

  protected openEditor(): void {
    this.dialog.open(AdventurerStatsEditorComponent);
  }
}
