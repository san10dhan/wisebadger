import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GroceryDashboard } from './grocery-dashboard';

describe('GroceryDashboard', () => {
  let component: GroceryDashboard;
  let fixture: ComponentFixture<GroceryDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroceryDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(GroceryDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
