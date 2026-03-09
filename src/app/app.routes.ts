import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AccountListComponent } from './components/accounts/account-list/account-list.component';
import { BetAutomationComponent } from './components/betting/bet-automation/bet-automation.component';
import { BetHistoryComponent } from './components/betting/bet-history/bet-history.component';
import { OverviewComponent } from './components/statistics/overview/overview.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'accounts', component: AccountListComponent },
  { path: 'bet-automation', component: BetAutomationComponent },
  { path: 'bet-history', component: BetHistoryComponent },
  { path: 'statistics', component: OverviewComponent }
];