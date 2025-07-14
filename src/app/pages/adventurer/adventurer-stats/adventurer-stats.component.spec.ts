import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdventurerStatsComponent } from './adventurer-stats.component';

describe('AdventurerStatsComponent', () => {
  let component: AdventurerStatsComponent;
  let fixture: ComponentFixture<AdventurerStatsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdventurerStatsComponent]
    });
    fixture = TestBed.createComponent(AdventurerStatsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
