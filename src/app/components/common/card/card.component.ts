import { Component, model } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [MatIconButton, MatIcon],
  selector: 'uav-card',
  styleUrl: './card.component.scss',
  templateUrl: './card.component.html',
})
export class CardComponent {
  public readonly expanded = model(true);
}
