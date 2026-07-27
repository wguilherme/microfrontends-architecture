import { Routes } from '@angular/router';
import { OrdersLayout } from './layout/orders-layout';
import { OrderList } from './pages/order-list/order-list';
import { NewOrder } from './pages/new-order/new-order';

/** Route tree exposed to the shell via Module Federation (`./routes`). */
export const routes: Routes = [
  {
    path: '',
    component: OrdersLayout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'list' },
      { path: 'list', component: OrderList },
      { path: 'new', component: NewOrder },
    ],
  },
];
