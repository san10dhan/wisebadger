import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'budgets',
        loadComponent: () =>
          import('./features/budget/components/budget-list/budget-list').then((m) => m.BudgetList),
      },
      {
        path: 'groceries',
        loadComponent: () =>
          import('./features/groceries/pages/grocery-dashboard/grocery-dashboard').then(
            (m) => m.GroceryDashboard,
          ),
      },
      {
        path: 'groceries/shopping-list',
        loadComponent: () =>
          import('./features/groceries/components/shopping-list/shopping-list').then(
            (m) => m.ShoppingList,
          ),
      },
      {
        path: 'expenses',
        loadComponent: () => import('./features/expenses/expenses').then((m) => m.Expenses),
      },
      {
        path: 'bills',
        loadComponent: () => import('./features/bills/bills').then((m) => m.Bills),
      },
      {
        path: 'wishlist',
        loadComponent: () => import('./features/wishlist/wishlist').then((m) => m.Wishlist),
      },
      {
        path: '**',
        redirectTo: 'dashboard',
      },
    ],
  },
];
