import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoadingSkeletonComponent } from '../../shared/loading-skeleton/loading-skeleton.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ToastService } from '../../../services/toast.service';

interface Bet {
  id: string;
  event: string;
  sport: string;
  betType: string;
  odds: number;
  stake: number;
  potentialWin: number;
  actualWin: number;
  account: string;
  ipAddress: string;
  status: 'won' | 'lost' | 'pending' | 'void';
  statusClass: string;
  placedAt: string;
  settledAt: string;
  league: string;
  strategy: string;
  isLive: boolean;
}

@Component({
  selector: 'app-bet-history',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    LoadingSkeletonComponent,
    EmptyStateComponent
  ],
  templateUrl: './bet-history.component.html',
  styleUrls: ['./bet-history.component.css']
})
export class BetHistoryComponent implements OnInit {
  isLoading = true;

  searchQuery = '';
  selectedStatus = 'all';
  selectedSport = 'all';
  selectedAccount = 'all';
  dateRange = '7days';

  currentPage = 1;
  itemsPerPage = 10;
  totalItems = 0;

  allBets: Bet[] = [
    {
      id: 'BET001',
      event: 'Man City vs Arsenal',
      sport: 'Calcio',
      betType: 'Oltre 2.5 Goal',
      odds: 1.85,
      stake: 50,
      potentialWin: 92.50,
      actualWin: 92.50,
      account: 'Bet365',
      ipAddress: '192.168.1.101',
      status: 'won',
      statusClass: 'bg-success',
      placedAt: '08/02/2024 14:30',
      settledAt: '08/02/2024 16:45',
      league: 'Premier League',
      strategy: 'Scanner Scommesse di Valore',
      isLive: false
    },
    {
      id: 'BET002',
      event: 'Lakers vs Warriors',
      sport: 'Basket',
      betType: 'Lakers -5.5',
      odds: 1.90,
      stake: 75,
      potentialWin: 142.50,
      actualWin: 0,
      account: '1xBet',
      ipAddress: '192.168.1.102',
      status: 'lost',
      statusClass: 'bg-danger',
      placedAt: '08/02/2024 19:00',
      settledAt: '08/02/2024 21:30',
      league: 'NBA',
      strategy: 'Cercatore Arbitraggi',
      isLive: false
    },
    {
      id: 'BET003',
      event: 'Real Madrid vs Barcelona',
      sport: 'Calcio',
      betType: 'Entrambe Segnano',
      odds: 1.75,
      stake: 100,
      potentialWin: 175.00,
      actualWin: 0,
      account: 'Betway',
      ipAddress: '192.168.1.104',
      status: 'pending',
      statusClass: 'bg-warning text-dark',
      placedAt: '08/02/2024 20:15',
      settledAt: '-',
      league: 'La Liga',
      strategy: 'Abbinatore Quote Live',
      isLive: true
    },
    {
      id: 'BET004',
      event: 'Nadal vs Djokovic',
      sport: 'Tennis',
      betType: 'Vittoria Nadal',
      odds: 2.10,
      stake: 60,
      potentialWin: 126.00,
      actualWin: 126.00,
      account: 'William Hill',
      ipAddress: '192.168.1.105',
      status: 'won',
      statusClass: 'bg-success',
      placedAt: '07/02/2024 15:00',
      settledAt: '07/02/2024 17:30',
      league: 'ATP Tour',
      strategy: 'Scanner Scommesse di Valore',
      isLive: false
    },
    {
      id: 'BET005',
      event: 'Yankees vs Red Sox',
      sport: 'Baseball',
      betType: 'Sotto 8.5',
      odds: 1.95,
      stake: 80,
      potentialWin: 156.00,
      actualWin: 156.00,
      account: 'Pinnacle',
      ipAddress: '192.168.1.103',
      status: 'won',
      statusClass: 'bg-success',
      placedAt: '07/02/2024 18:00',
      settledAt: '07/02/2024 21:00',
      league: 'MLB',
      strategy: 'Scommessa di Sistema',
      isLive: false
    },
    {
      id: 'BET006',
      event: 'Liverpool vs Chelsea',
      sport: 'Calcio',
      betType: 'Pareggio',
      odds: 3.20,
      stake: 50,
      potentialWin: 160.00,
      actualWin: 0,
      account: 'Bet365',
      ipAddress: '192.168.1.101',
      status: 'lost',
      statusClass: 'bg-danger',
      placedAt: '06/02/2024 16:00',
      settledAt: '06/02/2024 18:00',
      league: 'Premier League',
      strategy: 'Scanner Scommesse di Valore',
      isLive: false
    },
    {
      id: 'BET007',
      event: 'Celtics vs Heat',
      sport: 'Basket',
      betType: 'Oltre 215.5',
      odds: 1.88,
      stake: 100,
      potentialWin: 188.00,
      actualWin: 188.00,
      account: '1xBet',
      ipAddress: '192.168.1.102',
      status: 'won',
      statusClass: 'bg-success',
      placedAt: '06/02/2024 20:00',
      settledAt: '06/02/2024 22:30',
      league: 'NBA',
      strategy: 'Cercatore Arbitraggi',
      isLive: false
    },
    {
      id: 'BET008',
      event: 'PSG vs Marsiglia',
      sport: 'Calcio',
      betType: 'Vittoria PSG',
      odds: 1.50,
      stake: 150,
      potentialWin: 225.00,
      actualWin: 0,
      account: 'Betway',
      ipAddress: '192.168.1.104',
      status: 'void',
      statusClass: 'bg-secondary',
      placedAt: '05/02/2024 19:00',
      settledAt: '05/02/2024 19:15',
      league: 'Ligue 1',
      strategy: 'Abbinatore Quote Live',
      isLive: false
    }
  ];

  filteredBets: Bet[] = [];
  displayedBets: Bet[] = [];

  stats = {
    totalBets: 0,
    wonBets: 0,
    lostBets: 0,
    pendingBets: 0,
    totalStaked: 0,
    totalReturns: 0,
    netProfit: 0,
    winRate: 0
  };

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
      this.filteredBets = [...this.allBets];
      this.applyFilters();
      this.calculateStats();
    }, 1500);
  }

  applyFilters() {
    this.filteredBets = this.allBets.filter(bet => {
      const matchesSearch = !this.searchQuery ||
        bet.event.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        bet.betType.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        bet.account.toLowerCase().includes(this.searchQuery.toLowerCase());

      const matchesStatus = this.selectedStatus === 'all' || bet.status === this.selectedStatus;
      const matchesSport = this.selectedSport === 'all' || bet.sport === this.selectedSport;
      const matchesAccount = this.selectedAccount === 'all' || bet.account === this.selectedAccount;

      return matchesSearch && matchesStatus && matchesSport && matchesAccount;
    });

    this.totalItems = this.filteredBets.length;
    this.currentPage = 1;
    this.updateDisplayedBets();
    this.calculateStats();
  }

  updateDisplayedBets() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.displayedBets = this.filteredBets.slice(startIndex, endIndex);
  }

  calculateStats() {
    const bets = this.filteredBets;
    this.stats.totalBets = bets.length;
    this.stats.wonBets = bets.filter(b => b.status === 'won').length;
    this.stats.lostBets = bets.filter(b => b.status === 'lost').length;
    this.stats.pendingBets = bets.filter(b => b.status === 'pending').length;
    this.stats.totalStaked = bets.reduce((sum, b) => sum + b.stake, 0);
    this.stats.totalReturns = bets.filter(b => b.status === 'won').reduce((sum, b) => sum + b.actualWin, 0);
    this.stats.netProfit = this.stats.totalReturns - this.stats.totalStaked;
    this.stats.winRate = this.stats.totalBets > 0 ? (this.stats.wonBets / this.stats.totalBets) * 100 : 0;
  }

  clearFilters() {
    this.searchQuery = '';
    this.selectedStatus = 'all';
    this.selectedSport = 'all';
    this.selectedAccount = 'all';
    this.applyFilters();

    this.toastService.info('Filtri Cancellati', 'Visualizzazione di tutte le scommesse');
  }

  exportToCSV() {
    this.toastService.success('Esportazione Avviata', 'Download dello storico scommesse in CSV...');

    setTimeout(() => {
      this.toastService.success('Esportazione Completata', 'Storico scommesse scaricato con successo');
    }, 1000);
  }

  viewBetDetails(bet: Bet) {
    this.toastService.info('Dettagli Scommessa', `Visualizzazione dettagli per ${bet.event}`);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updateDisplayedBets();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updateDisplayedBets();
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.updateDisplayedBets();
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.itemsPerPage);
  }

  get pages(): number[] {
    const maxPages = 5;
    const pages: number[] = [];
    let startPage = Math.max(1, this.currentPage - Math.floor(maxPages / 2));
    let endPage = Math.min(this.totalPages, startPage + maxPages - 1);

    if (endPage - startPage < maxPages - 1) {
      startPage = Math.max(1, endPage - maxPages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'won': return 'bi-check-circle-fill';
      case 'lost': return 'bi-x-circle-fill';
      case 'pending': return 'bi-hourglass-split';
      case 'void': return 'bi-dash-circle-fill';
      default: return 'bi-circle';
    }
  }

  getSportIcon(sport: string): string {
    switch (sport) {
      case 'Calcio': return '⚽';
      case 'Basket': return '🏀';
      case 'Tennis': return '🎾';
      case 'Baseball': return '⚾';
      case 'Hockey': return '🏒';
      default: return '🎯';
    }
  }
}