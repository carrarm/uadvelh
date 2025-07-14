import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ButtonComponent } from '@components/button/button.component';
import { DialogComponent } from '@components/dialog/dialog.component';
import { DisciplineListComponent } from '@components/discipline-list/discipline-list.component';
import { NumberInputComponent } from '@components/number-input/number-input.component';
import { ObjectListComponent } from '@components/object-list/object-list.component';
import { WeaponListComponent } from '@components/weapon-list/weapon-list.component';
import { AdventurerStatsComponent } from './adventurer-stats/adventurer-stats.component';
import { AdventurerComponent } from './adventurer.component';
import { DisciplineEditorComponent } from './discipline-editor/discipline-editor.component';
import { ObjectEditorComponent } from './object-editor/object-editor.component';
import { WeaponEditorComponent } from './weapon-editor/weapon-editor.component';

@NgModule({
  declarations: [
    AdventurerComponent,
    DisciplineEditorComponent,
    WeaponEditorComponent,
    AdventurerStatsComponent,
    ObjectEditorComponent,
  ],
  imports: [
    ButtonComponent,
    CommonModule,
    DialogComponent,
    DisciplineListComponent,
    NumberInputComponent,
    ObjectListComponent,
    WeaponListComponent,
  ],
})
export class AdventurerModule {}
