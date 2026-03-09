import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../../services/toast.service';

interface BetStrategy {
  name: string;
  type: string;
  sport: string;
  minOdds: number;
  maxOdds: number;
  stake: number;
  selectedAccounts: string[];
  filters: {
    leagues: string[];
    timeframe: string;
  };
}

interface Account {
  id: string;
  name: string;
  balance: number;
  ipAddress: string;
  isSelected: boolean;
}

@Component({
  selector: 'app-bet-wizard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bet-wizard.component.html',
  styleUrls: ['./bet-wizard.component.css']
})
export class BetWizardComponent {
  currentStep = 1;
  totalSteps = 4;

  strategy: BetStrategy = {
    name: '',
    type: '',
    sport: '',
    minOdds: 1.50,
    maxOdds: 3.00,
    stake: 50,
    selectedAccounts: [],
    filters: {
      leagues: [],
      timeframe: '24h'
    }
  };

  strategyTypes = [
    { value: 'value', label: 'Scommessa di Valore', description: 'Trova quote sottovalutate basate su analisi statistica', icon: 'bi-graph-up' },
    { value: 'arbitrage', label: 'Arbitraggio', description: 'Profitto garantito scommettendo su tutti i risultati', icon: 'bi-arrow-left-right' },
    { value: 'matched', label: 'Scommessa Abbinata', description: 'Scommesse senza rischio usando le offerte dei bookmaker', icon: 'bi-check2-all' },
    { value: 'system', label: 'Scommessa di Sistema', description: 'Combinazioni multiple dalle selezioni', icon: 'bi-grid-3x3' }
  ];

  sports = [
    { value: 'football', label: 'Calcio', icon: '⚽' },
    { value: 'basketball', label: 'Basket', icon: '🏀' },
    { value: 'tennis', label: 'Tennis', icon: '🎾' },
    { value: 'baseball', label: 'Baseball', icon: '⚾' },
    { value: 'hockey', label: 'Hockey su Ghiaccio', icon: '🏒' },
    { value: 'multisport', label: 'Multi-Sport', icon: '🎯' }
  ];

  accounts: Account[] = [
    { id: '1', name: 'Bet365', balance: 3250.00, ipAddress: '192.168.1.101', isSelected: false },
    { id: '2', name: '1xBet', balance: 2890.50, ipAddress: '192.168.1.102', isSelected: false },
    { id: '3', name: 'Betway', balance: 4120.00, ipAddress: '192.168.1.104', isSelected: false },
    { id: '4', name: 'William Hill', balance: 1598.00, ipAddress: '192.168.1.105', isSelected: false },
    { id: '5', name: 'Pinnacle', balance: 600.00, ipAddress: '192.168.1.103', isSelected: false }
  ];

  leagues = [
    'Premier League', 'La Liga', 'Bundesliga', 'Serie A', 'Ligue 1',
    'Champions League', 'Europa League', 'NBA', 'ATP Tour', 'MLB'
  ];

  constructor(private toastService: ToastService) {}

  get isStep1Valid(): boolean {
    return this.strategy.name.trim().length > 0 && this.strategy.type.length > 0;
  }

  get isStep2Valid(): boolean {
    return this.strategy.sport.length > 0 &&
           this.strategy.minOdds > 0 &&
           this.strategy.maxOdds > this.strategy.minOdds;
  }

  get isStep3Valid(): boolean {
    return this.strategy.selectedAccounts.length > 0 && this.strategy.stake > 0;
  }

  get selectedAccountsCount(): number {
    return this.accounts.filter(acc => acc.isSelected).length;
  }

  get totalStake(): number {
    return this.strategy.stake * this.selectedAccountsCount;
  }

  get estimatedProfit(): number {
    const avgOdds = (this.strategy.minOdds + this.strategy.maxOdds) / 2;
    return this.totalStake * (avgOdds - 1);
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;

      this.toastService.info(
        `Passo ${this.currentStep} di ${this.totalSteps}`,
        this.getStepTitle(this.currentStep)
      );
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  selectStrategyType(type: string) {
    this.strategy.type = type;
    const selectedType = this.strategyTypes.find(t => t.value === type);
    if (selectedType) {
      this.toastService.success(
        'Tipo di Strategia Selezionato',
        selectedType.label
      );
    }
  }

  selectSport(sport: string) {
    this.strategy.sport = sport;
    const selectedSport = this.sports.find(s => s.value === sport);
    if (selectedSport) {
      this.toastService.info(
        'Sport Selezionato',
        `${selectedSport.icon} ${selectedSport.label}`
      );
    }
  }

  toggleAccount(accountId: string) {
    const account = this.accounts.find(acc => acc.id === accountId);
    if (account) {
      account.isSelected = !account.isSelected;
      this.updateSelectedAccounts();

      if (account.isSelected) {
        this.toastService.success(
          'Conto Aggiunto',
          `${account.name} - IP: ${account.ipAddress}`
        );
      }
    }
  }

  updateSelectedAccounts() {
    this.strategy.selectedAccounts = this.accounts
      .filter(acc => acc.isSelected)
      .map(acc => acc.name);
  }

  toggleLeague(league: string) {
    const index = this.strategy.filters.leagues.indexOf(league);
    if (index > -1) {
      this.strategy.filters.leagues.splice(index, 1);
    } else {
      this.strategy.filters.leagues.push(league);
    }
  }

  isLeagueSelected(league: string): boolean {
    return this.strategy.filters.leagues.includes(league);
  }

  createStrategy() {
    this.toastService.info(
      'Distribuzione Strategia...',
      'Inizializzazione container Docker e assegnazione IP'
    );

    setTimeout(() => {
      this.toastService.success(
        '🎉 Strategia Distribuita con Successo!',
        `${this.strategy.name} è ora in esecuzione su ${this.selectedAccountsCount} conti con esecuzione parallela`
      );

      this.closeModal();
      this.resetForm();
    }, 1500);
  }

  closeModal() {
    const modalElement = document.getElementById('betWizardModal');
    if (modalElement) {
      const bootstrapModal = (window as any).bootstrap?.Modal?.getInstance(modalElement);
      if (bootstrapModal) {
        bootstrapModal.hide();
      } else {
        const modal = new (window as any).bootstrap.Modal(modalElement);
        modal.hide();
      }
    }
  }

  resetForm() {
    this.currentStep = 1;
    this.strategy = {
      name: '',
      type: '',
      sport: '',
      minOdds: 1.50,
      maxOdds: 3.00,
      stake: 50,
      selectedAccounts: [],
      filters: {
        leagues: [],
        timeframe: '24h'
      }
    };
    this.accounts.forEach(acc => acc.isSelected = false);
  }

  getProgressPercentage(): number {
    return (this.currentStep / this.totalSteps) * 100;
  }

  getStepTitle(step: number): string {
    switch (step) {
      case 1: return 'Informazioni di Base';
      case 2: return 'Configurazione Strategia';
      case 3: return 'Selezione Conti';
      case 4: return 'Riepilogo e Lancio';
      default: return '';
    }
  }

  getStrategyTypeLabel(value: string): string {
    const type = this.strategyTypes.find(t => t.value === value);
    return type ? type.label : value;
  }

  getSportLabel(value: string): string {
    const sport = this.sports.find(s => s.value === value);
    return sport ? sport.label : value;
  }
}