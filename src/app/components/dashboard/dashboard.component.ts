import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IpManagementComponent } from '../modals/ip-management/ip-management.component';
import { LoadingSkeletonComponent } from '../shared/loading-skeleton/loading-skeleton.component';

interface RecentBet {
  id: number;
  event: string;
  betType: string;
  account: string;
  ipAddress: string;
  status: 'won' | 'lost' | 'pending';
  statusClass: string;
  amount: number;
  timeAgo: string;
  isLive: boolean;
}

interface Account {
  name: string;
  balance: number;
  change: number;
  activeBets: number;
  ipAddress: string;
  sessionStatus: 'active' | 'idle' | 'expired';
  lastUpdated: string;
  iconClass: string;
  iconColor: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, IpManagementComponent, LoadingSkeletonComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  isLoading = true;

  totalBalance = 12458.50;
  activeBets = 23;
  todaysProfit = 284.00;
  winRate = 62.5;

  Math = Math;

  systemStatus = {
    operational: true,
    encryptionActive: true,
    activeIPs: 5,
    totalIPs: 5,
    lastSync: '2 min fa',
    nextScrape: 28
  };

  isLoaded = false;

  private refreshInterval: any;
  private scrapeCountdown: any;

  recentBets: RecentBet[] = [
    {
      id: 1,
      event: 'Man City vs Arsenal',
      betType: 'Oltre 2.5 Goal',
      account: 'Bet365',
      ipAddress: '192.168.1.101',
      status: 'won',
      statusClass: 'bg-success',
      amount: 85.00,
      timeAgo: '2 min fa',
      isLive: false
    },
    {
      id: 2,
      event: 'Lakers vs Warriors',
      betType: 'Lakers -5.5',
      account: '1xBet',
      ipAddress: '192.168.1.102',
      status: 'lost',
      statusClass: 'bg-danger',
      amount: -50.00,
      timeAgo: '15 min fa',
      isLive: false
    },
    {
      id: 3,
      event: 'Real Madrid vs Barcelona',
      betType: 'Entrambe Segnano',
      account: 'Betway',
      ipAddress: '192.168.1.104',
      status: 'pending',
      statusClass: 'bg-warning text-dark',
      amount: 75.00,
      timeAgo: '30 min fa',
      isLive: true
    },
    {
      id: 4,
      event: 'Nadal vs Djokovic',
      betType: 'Vittoria Nadal',
      account: 'William Hill',
      ipAddress: '192.168.1.105',
      status: 'won',
      statusClass: 'bg-success',
      amount: 132.00,
      timeAgo: '1 ora fa',
      isLive: false
    },
    {
      id: 5,
      event: 'Yankees vs Red Sox',
      betType: 'Sotto 8.5',
      account: 'Pinnacle',
      ipAddress: '192.168.1.103',
      status: 'won',
      statusClass: 'bg-success',
      amount: 76.00,
      timeAgo: '2 ore fa',
      isLive: false
    }
  ];

  accounts: Account[] = [
    {
      name: 'Bet365',
      balance: 3250.00,
      change: 5.2,
      activeBets: 8,
      ipAddress: '192.168.1.101',
      sessionStatus: 'active',
      lastUpdated: '2 min fa',
      iconClass: 'bi-bookmark-star',
      iconColor: 'primary'
    },
    {
      name: '1xBet',
      balance: 2890.50,
      change: 3.8,
      activeBets: 5,
      ipAddress: '192.168.1.102',
      sessionStatus: 'active',
      lastUpdated: '2 min fa',
      iconClass: 'bi-bookmark-star',
      iconColor: 'info'
    },
    {
      name: 'Betway',
      balance: 4120.00,
      change: 12.1,
      activeBets: 10,
      ipAddress: '192.168.1.104',
      sessionStatus: 'active',
      lastUpdated: '1 min fa',
      iconClass: 'bi-bookmark-star',
      iconColor: 'success'
    },
    {
      name: 'William Hill',
      balance: 1598.00,
      change: -2.3,
      activeBets: 0,
      ipAddress: '192.168.1.105',
      sessionStatus: 'idle',
      lastUpdated: '10 min fa',
      iconClass: 'bi-bookmark-star',
      iconColor: 'dark'
    },
    {
      name: 'Pinnacle',
      balance: 600.00,
      change: -5.0,
      activeBets: 0,
      ipAddress: '192.168.1.103',
      sessionStatus: 'idle',
      lastUpdated: '15 min fa',
      iconClass: 'bi-bookmark-star',
      iconColor: 'warning'
    }
  ];

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
      this.isLoaded = true;
      this.animateCounters();
    }, 2000);

    this.startAutoRefresh();
    this.startScrapeCountdown();
  }

  ngOnDestroy() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
    if (this.scrapeCountdown) {
      clearInterval(this.scrapeCountdown);
    }
  }

  animateCounters() {
    this.animateValue('totalBalance', 0, this.totalBalance, 2000);
    this.animateValue('activeBets', 0, this.activeBets, 1500);
    this.animateValue('todaysProfit', 0, this.todaysProfit, 1800);
    this.animateValue('winRate', 0, this.winRate, 2000);
  }

  animateValue(id: string, start: number, end: number, duration: number) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        current = end;
        clearInterval(timer);
      }
      (this as any)[id] = current;
    }, 16);
  }

  startAutoRefresh() {
    this.refreshInterval = setInterval(() => {
      this.updateLastSync();
    }, 30000);
  }

  startScrapeCountdown() {
    this.scrapeCountdown = setInterval(() => {
      if (this.systemStatus.nextScrape > 0) {
        this.systemStatus.nextScrape--;
      } else {
        this.systemStatus.nextScrape = 30;
        this.simulateScrape();
      }
    }, 60000);
  }

  updateLastSync() {
    this.systemStatus.lastSync = 'Adesso';

    this.accounts.forEach(account => {
      if (account.sessionStatus === 'active') {
        account.lastUpdated = 'Adesso';
      }
    });
  }

  simulateScrape() {
    this.isLoading = true;

    setTimeout(() => {
      this.accounts.forEach(account => {
        const randomChange = (Math.random() - 0.5) * 100;
        account.balance += randomChange;
        account.balance = Math.max(0, account.balance);
        account.change = (Math.random() - 0.5) * 20;
        account.lastUpdated = 'Adesso';
      });

      this.totalBalance = this.accounts.reduce((sum, acc) => sum + acc.balance, 0);

      this.updateLastSync();
      this.isLoading = false;
    }, 1000);
  }

  getSessionStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'text-success';
      case 'idle': return 'text-warning';
      case 'expired': return 'text-danger';
      default: return 'text-muted';
    }
  }

  getSessionStatusIcon(status: string): string {
    switch (status) {
      case 'active': return 'bi-circle-fill';
      case 'idle': return 'bi-circle-fill';
      case 'expired': return 'bi-x-circle-fill';
      default: return 'bi-circle';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2
    }).format(amount);
  }

  formatPercentage(value: number): string {
    return value > 0 ? `+${value.toFixed(1)}%` : `${value.toFixed(1)}%`;
  }

  manualRefresh() {
    this.simulateScrape();
  }

  getStatusText(status: string): string {
    const statusMap: { [key: string]: string } = {
      'active': 'Attivo',
      'idle': 'Inattivo',
      'expired': 'Scaduto',
      'won': 'Vinta',
      'lost': 'Persa',
      'pending': 'In Attesa'
    };
    return statusMap[status] || status;
  }
}