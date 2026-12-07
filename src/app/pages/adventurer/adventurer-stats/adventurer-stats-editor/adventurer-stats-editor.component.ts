import { Component, inject } from '@angular/core';
import { DialogTitleComponent } from '@components/common/dialog-title/dialog-title.component';
import { MatDialogContent } from '@angular/material/dialog';
import { CounterComponent } from '@components/common/counter/counter.component';
import { AdventurerStateService } from '@core/services/adventurer-state.service';

@Component({
  imports: [DialogTitleComponent, MatDialogContent, CounterComponent],
  selector: 'uav-adventurer-stats-editor',
  styleUrl: './adventurer-stats-editor.component.scss',
  templateUrl: './adventurer-stats-editor.component.html',
})
export class AdventurerStatsEditorComponent {
  protected readonly adventurerState = inject(AdventurerStateService);

  protected changeMaxEndurance(value: number): void {
    this.adventurerState.maxEndurance.set(value);
    if (this.adventurerState.endurance() > this.adventurerState.maxEndurance()) {
      this.adventurerState.endurance.set(this.adventurerState.maxEndurance());
    }
  }
}
