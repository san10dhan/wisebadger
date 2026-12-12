import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FinancialInsight } from './financial-insight';

describe('FinancialInsight', () => {
  let component: FinancialInsight;
  let fixture: ComponentFixture<FinancialInsight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancialInsight],
    }).compileComponents();

    fixture = TestBed.createComponent(FinancialInsight);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
