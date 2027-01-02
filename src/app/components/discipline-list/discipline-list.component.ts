import {
  booleanAttribute,
  Component,
  computed,
  inject,
  input,
  signal,
} from "@angular/core";
import { MatIcon } from "@angular/material/icon";
import { Discipline } from "@core/data/disciplines/discipline.model";
import { DisciplinesService } from "@core/services/disciplines.service";
import { DisciplineRowComponent } from "@components/discipline-list/discipline-row/discipline-row.component";
import { NgTemplateOutlet } from "@angular/common";
import { WeaponService } from "@core/services/weapon.service";
import { D10FieldComponent } from "@components/common/d10-field/d10-field.component";
import { MASTERY_WEAPONS } from "@core/data/weapons";
import { DividerComponent } from "@components/common/divider/divider.component";
import { StrokedIconButtonComponent } from "@components/common/stroked-icon-button/stroked-icon-button.component";
import { MatTooltip } from "@angular/material/tooltip";

@Component({
  selector: "ls-discipline-list",
  imports: [
    MatIcon,
    DisciplineRowComponent,
    NgTemplateOutlet,
    D10FieldComponent,
    DividerComponent,
    StrokedIconButtonComponent,
    MatTooltip,
  ],
  templateUrl: "./discipline-list.component.html",
  styleUrl: "./discipline-list.component.scss",
})
export class DisciplineListComponent {
  public readonly list = input<"known" | "unknown" | "all">("all");
  public readonly text = input<"full" | "summary">("full");
  public readonly canAdd = input(false, { transform: booleanAttribute });
  public readonly canDelete = input(false, { transform: booleanAttribute });

  protected readonly weaponService = inject(WeaponService);

  private readonly disciplineService = inject(DisciplinesService);

  protected readonly expandedDiscipline = signal<string | undefined>(undefined);

  protected readonly disciplines = computed<Discipline[]>(() => {
    const listByType = {
      known: this.disciplineService.knownDisciplines(),
      unknown: this.disciplineService.unknownDisciplines(),
      all: this.disciplineService.allDisciplines,
    };
    return listByType[this.list()];
  });
  protected readonly withDescription = computed(() => this.text() === "full");
  protected readonly d10Value = computed(() =>
    this.weaponService.masteredWeaponType()
      ? MASTERY_WEAPONS.findIndex(
          (w) => w.key === this.weaponService.masteredWeaponKey()
        ) + 1
      : undefined
  );

  protected readonly weaponMasteryKey = "MAITRISE_DES_ARMES";
  protected readonly d10Weapons = MASTERY_WEAPONS.map((w) => w.name);

  protected addToAdventurer(discipline: Discipline): void {
    this.disciplineService.learnDiscipline(discipline.key);
  }

  protected masterRandomWeapon(randomValue?: number): void {
    if (!randomValue || randomValue > MASTERY_WEAPONS.length) {
      return;
    }
    this.weaponService.masteredWeaponKey.set(MASTERY_WEAPONS[randomValue - 1].key);
  }

  protected removeFromAdventurer(discipline: Discipline): void {
    this.disciplineService.forgetDiscipline(discipline.key);
  }

  protected toggleDisciplineDetail(discipline: Discipline, expanded: boolean): void {
    this.expandedDiscipline.set(expanded ? discipline.key : undefined);
  }
}
