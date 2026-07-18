import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { OrdersStore } from '../../core/orders-store';

@Component({
  selector: 'ord-order-list',
  imports: [CurrencyPipe, DatePipe, RouterLink, MatTableModule, MatButtonModule, MatIconModule],
  template: `
    <div class="header">
      <h1>Orders</h1>
      <button matButton="filled" routerLink="../new">
        <mat-icon>add</mat-icon>
        New order
      </button>
    </div>

    <table mat-table [dataSource]="store.orders()" class="orders-table">
      <ng-container matColumnDef="id">
        <th mat-header-cell *matHeaderCellDef>Order</th>
        <td mat-cell *matCellDef="let order">{{ order.id }}</td>
      </ng-container>
      <ng-container matColumnDef="customerName">
        <th mat-header-cell *matHeaderCellDef>Customer</th>
        <td mat-cell *matCellDef="let order">{{ order.customerName }}</td>
      </ng-container>
      <ng-container matColumnDef="total">
        <th mat-header-cell *matHeaderCellDef>Total</th>
        <td mat-cell *matCellDef="let order">{{ order.total | currency }}</td>
      </ng-container>
      <ng-container matColumnDef="createdAt">
        <th mat-header-cell *matHeaderCellDef>Created</th>
        <td mat-cell *matCellDef="let order">{{ order.createdAt | date: 'short' }}</td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="columns"></tr>
      <tr mat-row *matRowDef="let row; columns: columns"></tr>
    </table>
  `,
  styles: `
    .header { display: flex; align-items: center; justify-content: space-between; }
    .orders-table { width: 100%; margin-top: 16px; }
  `,
})
export class OrderList {
  protected readonly store = inject(OrdersStore);
  protected readonly columns = ['id', 'customerName', 'total', 'createdAt'];
}
