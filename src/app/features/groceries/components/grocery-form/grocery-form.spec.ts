import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GroceryForm } from './grocery-form';

describe('GroceryForm', () => {
  let component: GroceryForm;
  let fixture: ComponentFixture<GroceryForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroceryForm],
    }).compileComponents();

    fixture = TestBed.createComponent(GroceryForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
