import { computed, Service, signal } from '@angular/core';

@Service()
export class ConfigStateService {
  public readonly screenSize = signal(800);

  public readonly mobileDisplay = computed(() => this.screenSize() < 700);
}
