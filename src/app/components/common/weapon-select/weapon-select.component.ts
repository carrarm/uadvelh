import { Component, model } from '@angular/core';
import { MatFormField, MatOption, MatSelect } from '@angular/material/select';
import { WEAPONS } from '@core/data/weapons';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [MatSelect, MatOption, MatFormField, FormsModule],
  selector: 'uav-weapon-select',
  styleUrl: './weapon-select.component.scss',
  templateUrl: './weapon-select.component.html',
})
export class WeaponSelectComponent {
  public readonly value = model<string>();

  protected readonly allWeapons = WEAPONS;
}
