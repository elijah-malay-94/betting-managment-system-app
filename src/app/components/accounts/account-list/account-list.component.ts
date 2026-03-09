import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LoadingSkeletonComponent } from '../../shared/loading-skeleton/loading-skeleton.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ConfirmationModalComponent } from '../../shared/confirmation-modal/confirmation-modal.component';
import { ToastService } from '../../../services/toast.service';

interface Account {
  id: string;
  name: string;
  username: string;
  balance: number;
  previousBalance: number;
  change: number;
  activeBets: number;
  totalBets: number;
  winRate: number;
  profit: number;
  ipAddress: string;
  sessionStatus: 'active' | 'idle' | 'expired';
  lastLogin: string;
  created: string;
  status: 'active' | 'suspended' | 'maintenance';
  iconColor: string;
}

@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [
    CommonModule, 
    RouterLink, 
    LoadingSkeletonComponent, 
    EmptyStateComponent,
    ConfirmationModalComponent
  ],
  templateUrl: './account-list.component.html',
  styleUrls: ['./account-list.component.css']
})
export class AccountListComponent implements OnInit {
  @ViewChild(ConfirmationModalComponent) confirmationModal!: ConfirmationModalComponent;

  isLoading = true;
  selectedAccount: Account | null = null;

  accounts: Account[] = [
    {
      id: '1',
      name: 'Bet365',
      username: 'user_bet365_01',
      balance: 3250.00,
      previousBalance: 3085.00,
      change: 5.2,
      activeBets: 8,
      totalBets: 342,
      winRate: 64.3,
      profit: 1245.80,
      ipAddress: '192.168.1.101',
      sessionStatus: 'active',
      lastLogin: '2 min fa',
      created: '15 Gen 2024',
      status: 'active',
      iconColor: 'primary'
    },
    {
      id: '2',
      name: '1xBet',
      username: 'user_1xbet_02',
      balance: 2890.50,
      previousBalance: 2785.00,
      change: 3.8,
      activeBets: 5,
      totalBets: 289,
      winRate: 58.1,
      profit: 892.40,
      ipAddress: '192.168.1.102',
      sessionStatus: 'active',
      lastLogin: '5 min fa',
      created: '20 Gen 2024',
      status: 'active',
      iconColor: 'info'
    },
    {
      id: '3',
      name: 'Betway',
      username: 'user_betway_03',
      balance: 4120.00,
      previousBalance: 3680.00,
      change: 12.1,
      activeBets: 10,
      totalBets: 456,
      winRate: 71.2,
      profit: 2340.00,
      ipAddress: '192.168.1.104',
      sessionStatus: 'active',
      lastLogin: '1 min fa',
      created: '01 Feb 2024',
      status: 'active',
      iconColor: 'success'
    },
    {
      id: '4',
      name: 'William Hill',
      username: 'user_williamhill_04',
      balance: 1598.00,
      previousBalance: 1635.00,
      change: -2.3,
      activeBets: 0,
      totalBets: 198,
      winRate: 45.8,
      profit: -234.50,
      ipAddress: '192.168.1.105',
      sessionStatus: 'idle',
      lastLogin: '2 ore fa',
      created: '28 Gen 2024',
      status: 'active',
      iconColor: 'dark'
    },
    {
      id: '5',
      name: 'Pinnacle',
      username: 'user_pinnacle_05',
      balance: 600.00,
      previousBalance: 632.00,
      change: -5.0,
      activeBets: 0,
      totalBets: 145,
      winRate: 52.4,
      profit: 125.30,
      ipAddress: '192.168.1.103',
      sessionStatus: 'idle',
      lastLogin: '1 giorno fa',
      created: '10 Feb 2024',
      status: 'active',
      iconColor: 'warning'
    }
  ];

  stats = {
    totalAccounts: 5,
    activeAccounts: 3,
    totalBalance: 12458.50,
    totalProfit: 4369.00
  };

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
      this.calculateStats();
    }, 1500);
  }

  calculateStats() {
    this.stats.totalAccounts = this.accounts.length;
    this.stats.activeAccounts = this.accounts.filter(a => a.sessionStatus === 'active').length;
    this.stats.totalBalance = this.accounts.reduce((sum, acc) => sum + acc.balance, 0);
    this.stats.totalProfit = this.accounts.reduce((sum, acc) => sum + acc.profit, 0);
  }

  getSessionStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'text-success';
      case 'idle': return 'text-warning';
      case 'expired': return 'text-danger';
      default: return 'text-muted';
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'active': return 'bg-success';
      case 'suspended': return 'bg-danger';
      case 'maintenance': return 'bg-warning text-dark';
      default: return 'bg-secondary';
    }
  }

  viewDetails(account: Account) {
    this.selectedAccount = account;
    this.toastService.info(
      'Dettagli Conto',
      `Visualizzazione dettagli conto ${account.name}`
    );
  }

  refreshAccount(account: Account) {
    this.toastService.info(
      'Aggiornamento Conto',
      `Recupero dati aggiornati per ${account.name}...`
    );

    setTimeout(() => {
      const randomChange = (Math.random() - 0.5) * 100;
      account.previousBalance = account.balance;
      account.balance += randomChange;
      account.change = ((account.balance - account.previousBalance) / account.previousBalance) * 100;
      account.lastLogin = 'Adesso';
      account.sessionStatus = 'active';

      this.calculateStats();

      this.toastService.success(
        'Conto Aggiornato',
        `${account.name} aggiornato con successo`
      );
    }, 2000);
  }

  suspendAccount(account: Account) {
    this.confirmationModal.show({
      title: 'Sospendi Conto',
      message: `Sei sicuro di voler sospendere "${account.name}"? Potrai riattivarlo in seguito.`,
      confirmText: 'Sospendi',
      cancelText: 'Annulla',
      type: 'warning',
      icon: 'bi-pause-circle-fill'
    });

    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      account.status = 'suspended';
      account.sessionStatus = 'expired';

      this.toastService.warning(
        'Conto Sospeso',
        `${account.name} è stato sospeso`
      );

      subscription.unsubscribe();
    });
  }

  deleteAccount(account: Account) {
    this.confirmationModal.show({
      title: 'Elimina Conto',
      message: `Sei sicuro di voler eliminare "${account.name}"? Questa azione non può essere annullata e tutti i dati andranno persi.`,
      confirmText: 'Elimina',
      cancelText: 'Annulla',
      type: 'danger',
      icon: 'bi-trash-fill'
    });

    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      this.accounts = this.accounts.filter(a => a.id !== account.id);
      this.calculateStats();

      this.toastService.error(
        'Conto Eliminato',
        `${account.name} è stato rimosso definitivamente`
      );

      subscription.unsubscribe();
    });
  }

  addAccount() {
    this.toastService.info(
      'Aggiungi Conto',
      'Modale di creazione conto in arrivo!'
    );
  }
}