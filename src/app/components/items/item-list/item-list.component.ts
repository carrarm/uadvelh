import { Component, contentChild, input, output, TemplateRef } from "@angular/core";
import { DividerComponent } from "@components/common/divider/divider.component";
import { ListItem } from "@components/items/list-item.model";
import { NgTemplateOutlet } from "@angular/common";

@Component({
  imports: [DividerComponent, NgTemplateOutlet],
  selector: "ls-item-list",
  styleUrl: "./item-list.component.scss",
  templateUrl: "./item-list.component.html",
})
export class ItemListComponent<B> {
  public readonly items = input.required<ListItem<B>[]>();
  public readonly emptyText = input("Aucun élément");
  public readonly mode = input<"view" | "edit">("view");
  public readonly edit = output<string>();
  public readonly save = output<string>();
  public readonly remove = output<string>();

  protected readonly itemTemplate =
    contentChild.required<TemplateRef<unknown>>("itemTemplate");
}
