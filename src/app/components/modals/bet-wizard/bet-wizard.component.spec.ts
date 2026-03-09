import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BetWizardComponent } from './bet-wizard.component';

describe('BetWizardComponent', () => {
  let component: BetWizardComponent;
  let fixture: ComponentFixture<BetWizardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BetWizardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BetWizardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
