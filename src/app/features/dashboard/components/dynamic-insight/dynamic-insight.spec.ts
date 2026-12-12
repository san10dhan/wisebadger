import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DynamicInsight } from './dynamic-insight';

describe('DynamicInsight', () => {
  let component: DynamicInsight;
  let fixture: ComponentFixture<DynamicInsight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicInsight],
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicInsight);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
