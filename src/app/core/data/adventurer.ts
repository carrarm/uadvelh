const ADVENTURER_STORAGE_KEY = 'adventurer';

export class Adventurer {
  public hab = 0;
  public end = 0;
  public purse = 0;

  constructor() {
    const adventurer = localStorage.getItem(ADVENTURER_STORAGE_KEY);
    if (adventurer) {
      const { hab, end, purse } = JSON.parse(adventurer);
      this.hab = hab;
      this.end = end;
      this.purse = purse;
    }
  }

  public updateHab(hab: number): void {
    this.hab = hab < 0 ? 0 : hab;
    this.updateAdventurer();
  }

  public updateEnd(end: number): void {
    this.end = end < 0 ? 0 : end;
    this.updateAdventurer();
  }

  public updatePurse(gold: number): void {
    this.purse = gold < 0 ? 0 : gold;
    this.updateAdventurer();
  }

  private updateAdventurer(): void {
    localStorage.setItem(
      ADVENTURER_STORAGE_KEY,
      JSON.stringify({ hab: this.hab, end: this.end, purse: this.purse })
    );
  }
}
