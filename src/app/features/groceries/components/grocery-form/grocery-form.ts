import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnChanges,
  SimpleChanges,
  inject,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { GroceryCategory, GroceryItem } from '../../models/grocery.model';

@Component({
  selector: 'app-grocery-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './grocery-form.html',
  styleUrl: './grocery-form.css',
})
export class GroceryForm implements OnChanges {
  private readonly fb = inject(FormBuilder);

  @Input() grocery: GroceryItem | null = null;

  @Output() save = new EventEmitter<Omit<GroceryItem, 'id'> | GroceryItem>();

  @Output() cancel = new EventEmitter<void>();

  readonly categories: GroceryCategory[] = [
    'Vegetables',
    'Fruits',
    'Dairy',
    'Grains',
    'Snacks',
    'Beverages',
    'Household',
    'Personal Care',
    'Other',
  ];

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    category: ['Vegetables' as GroceryCategory, Validators.required],
    quantity: [1, [Validators.required, Validators.min(0.01)]],
    unit: ['kg', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    purchaseDate: [new Date().toISOString().slice(0, 10), Validators.required],
    status: ['Purchased' as 'Purchased' | 'Pending', Validators.required],
    notes: [''],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['grocery']) {
      if (this.grocery) {
        this.form.patchValue(this.grocery);
      } else {
        this.form.reset({
          name: '',
          category: 'Vegetables',
          quantity: 1,
          unit: 'kg',
          price: 0,
          purchaseDate: new Date().toISOString().slice(0, 10),
          status: 'Purchased',
          notes: '',
        });
      }
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    if (this.grocery) {
      this.save.emit({
        ...value,
        id: this.grocery.id,
      });
    } else {
      this.save.emit(value);
    }
  }
}
