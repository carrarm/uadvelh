import { Component, computed, inject, signal } from "@angular/core";
import { DialogTitleComponent } from "@components/common/dialog-title/dialog-title.component";
import { MatDialogClose, MatDialogContent, MatDialogRef } from "@angular/material/dialog";
import { WeaponService } from "@core/services/weapon.service";
import { Weapon, WEAPON_TYPES, WeaponTypeKey } from "@core/data/weapons";
import { applyEach, form, FormField, required } from "@angular/forms/signals";
import { MatFormField, MatInput, MatLabel } from "@angular/material/input";
import { generateKey } from "@core/utils/storage.utils";
import { MatButton } from "@angular/material/button";
import { FormsModule } from "@angular/forms";
import { MatOption, MatSelect } from "@angular/material/select";
import { CounterComponent } from "@components/common/counter/counter.component";
import { MessageComponent } from "@components/common/message/message.component";
import { MatIcon } from "@angular/material/icon";

const MAX_WEAPONS = 2;

@Component({
  selector: "ls-weapon-editor",
  imports: [
    DialogTitleComponent,
    MatDialogContent,
    MatFormField,
    MatInput,
    MatLabel,
    FormField,
    MatButton,
    FormsModule,
    MatDialogClose,
    MatSelect,
    MatOption,
    CounterComponent,
    MessageComponent,
    MatIcon,
  ],
  templateUrl: "./weapon-editor.component.html",
  styleUrl: "./weapon-editor.component.scss",
})
export class WeaponEditorComponent {
  private readonly weaponService = inject(WeaponService);
  private readonly dialogRef = inject(MatDialogRef);

  private readonly weaponsModel = signal<{ weapons: Required<Weapon>[] }>({
    weapons: this.initWeaponForms(),
  });

  protected readonly weaponsForm = form(this.weaponsModel, (path) => {
    applyEach(path.weapons, (weapon) => {
      required(weapon.name);
      required(weapon.type);
    });
  });

  protected emptySlots = computed(() =>
    Array.from(
      { length: MAX_WEAPONS - this.weaponsModel().weapons.length },
      (_, idx) => idx
    )
  );

  protected readonly allWeaponTypes = WEAPON_TYPES;

  protected addWeapon(): void {
    if (this.weaponsModel().weapons.length >= MAX_WEAPONS) {
      return;
    }

    this.weaponsModel.update((model) => ({
      ...model,
      weapons: [...model.weapons, this.getDefaultWeaponForm()],
    }));
    const weapons = this.weaponsForm.weapons().value();
    const firstEmpty = weapons.findIndex((w) => !w.name);
    this.weaponsForm.weapons[firstEmpty]
      .name()
      .value.set(this.getDefaultName(WEAPON_TYPES[0].key));
  }

  protected removeWeapon(idx: number): void {
    this.weaponsModel.update((model) => ({
      ...model,
      weapons: model.weapons.filter((_, i) => i !== idx),
    }));
  }

  protected updateWeaponType(index: number, type: WeaponTypeKey): void {
    this.weaponsForm.weapons[index].name().value.set(this.getDefaultName(type));
  }

  protected saveWeapons(): void {
    const allWeapons = this.weaponsForm().value().weapons;
    this.weaponService.updateWeapons(allWeapons);
    this.dialogRef.close();
  }

  private getDefaultName(typeKey: WeaponTypeKey): string {
    return WEAPON_TYPES.find((w) => w.key === typeKey)?.name ?? "";
  }

  private initWeaponForms(): Required<Weapon>[] {
    return this.weaponService
      .ownedWeapons()
      .map((w) => ({ ...w, description: w.description ?? "" }));
  }

  private getDefaultWeaponForm(): Required<Weapon> {
    return {
      name: WEAPON_TYPES[0].name,
      description: "",
      key: generateKey(),
      type: WEAPON_TYPES[0].key,
      dexterityBonus: 0,
    };
  }
}
