import {
  booleanAttribute,
  Component,
  computed,
  inject,
  input,
  output,
} from "@angular/core";
import { WeaponService } from "@core/services/weapon.service";
import { Weapon } from "@core/data/weapons";
import { MessageComponent } from "@components/common/message/message.component";
import { ItemListComponent } from "@components/items/item-list/item-list.component";
import { ItemComponent } from "@components/items/item/item.component";
import { ListItem } from "@components/items/list-item.model";
import { BadgeComponent } from "@components/common/badge/badge.component";
import { MatIcon } from "@angular/material/icon";
import { MatTooltip } from "@angular/material/tooltip";

type WeaponItem = Weapon & { mastered: boolean };

@Component({
  selector: "ls-weapon-list",
  imports: [
    MessageComponent,
    ItemListComponent,
    ItemComponent,
    BadgeComponent,
    MatIcon,
    MatTooltip,
  ],
  templateUrl: "./weapon-list.component.html",
  styleUrl: "./weapon-list.component.scss",
})
export class WeaponListComponent {
  private readonly weaponService = inject(WeaponService);

  public readonly selectable = input(false, { transform: booleanAttribute });
  public readonly withModifiers = input(false, { transform: booleanAttribute });

  public readonly selected = output<Weapon>();

  protected readonly weapons = computed<ListItem<WeaponItem>[]>(() =>
    this.weaponService.ownedWeapons().map((weapon) => ({
      key: weapon.key,
      name: weapon.name,
      description: weapon.description,
      baseItem: { ...weapon, mastered: this.weaponService.isMasteredWeapon(weapon) },
    }))
  );
}
