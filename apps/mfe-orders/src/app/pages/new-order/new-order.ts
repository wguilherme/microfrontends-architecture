import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { OrdersStore } from '../../core/orders-store';

@Component({
  selector: 'ord-new-order',
  imports: [ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h1>New order</h1>
    <p class="hint">
      Creating an order emits <code>mfe:order-created</code> on the shared event
      bus: the shell shows a notification and the Dashboard updates its counter —
      without any coupling between the apps.
    </p>
    <mat-card appearance="outlined" class="form-card">
      <mat-card-content>
        <form [formGroup]="form" (ngSubmit)="submit()" class="form">
          <mat-form-field appearance="outline">
            <mat-label>Customer</mat-label>
            <input matInput formControlName="customerName" placeholder="Acme Corp" />
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Total ($)</mat-label>
            <input matInput type="number" formControlName="total" min="0.01" step="0.01" />
          </mat-form-field>
          <button matButton="filled" type="submit" [disabled]="form.invalid">
            Create order
          </button>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: `
    .hint { max-width: 480px; color: var(--mat-sys-on-surface-variant); }
    .form-card { max-width: 480px; margin-top: 16px; }
    .form { display: flex; flex-direction: column; gap: 8px; }
  `,
})
export class NewOrder {
  private readonly store = inject(OrdersStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly snackBar = inject(MatSnackBar);
  private readonly formBuilder = inject(NonNullableFormBuilder);

  protected readonly form = this.formBuilder.group({
    customerName: ['', [Validators.required, Validators.minLength(2)]],
    total: [0, [Validators.required, Validators.min(0.01)]],
  });

  protected submit(): void {
    if (this.form.invalid) {
      return;
    }
    const { customerName, total } = this.form.getRawValue();
    const order = this.store.create(customerName, total);
    this.snackBar.open(`Order ${order.id} created`, 'OK', { duration: 3000 });
    this.router.navigate(['../list'], { relativeTo: this.route });
  }
}
