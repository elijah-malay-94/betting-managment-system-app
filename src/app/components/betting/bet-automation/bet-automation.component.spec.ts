import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfirmationModalComponent } from '../../shared/confirmation-modal/confirmation-modal.component';
import { ToastService } from '../../../services/toast.service';

interface Strategy {
  name: string;
  description: string;
  type: string;
  typeClass: string;
  accounts: string;
  betsToday: number;
  winRate: number;
  profitLoss: number;
  status: string;
  statusClass: string;
}

@Component({
  selector: 'app-bet-automation',
  standalone: true,
  imports: [CommonModule, ConfirmationModalComponent],
  templateUrl: './bet-automation.component.html',
  styleUrls: ['./bet-automation.component.css']
})
export class BetAutomationComponent implements OnInit {
  @ViewChild(ConfirmationModalComponent) confirmationModal!: ConfirmationModalComponent;

  activeStrategies: Strategy[] = [
    {
      name: 'Value Bet Scanner',
      description: 'Football - Over 2.5 Goals',
      type: 'Value Betting',
      typeClass: 'bg-info',
      accounts: '3 accounts',
      betsToday: 47,
      winRate: 64,
      profitLoss: 142.50,
      status: 'Active',
      statusClass: 'bg-success'
    },
    {
      name: 'Arbitrage Finder',
      description: 'Multi-sport',
      type: 'Arbitrage',
      typeClass: 'bg-success',
      accounts: '5 accounts',
      betsToday: 28,
      winRate: 100,
      profitLoss: 86.20,
      status: 'Active',
      statusClass: 'bg-success'
    },
    {
      name: 'Live Odds Matcher',
      description: 'Tennis - Live',
      type: 'Matched Betting',
      typeClass: 'bg-warning',
      accounts: '2 accounts',
      betsToday: 67,
      winRate: 58,
      profitLoss: 55.30,
      status: 'Active',
      statusClass: 'bg-success'
    }
  ];

  pausedStrategies: Strategy[] = [
    {
      name: 'NBA Underdog Strategy',
      description: 'Basketball - NBA',
      type: 'System Betting',
      typeClass: 'bg-primary',
      accounts: '2 accounts',
      betsToday: 234,
      winRate: 42,
      profitLoss: -128.40,
      status: 'Paused',
      statusClass: 'bg-warning'
    },
    {
      name: 'Asian Handicap Scanner',
      description: 'Football - Premier League',
      type: 'Value Betting',
      typeClass: 'bg-info',
      accounts: '3 accounts',
      betsToday: 89,
      winRate: 51,
      profitLoss: 24.60,
      status: 'Paused',
      statusClass: 'bg-warning'
    }
  ];

  stats = {
    activeStrategies: 3,
    pausedStrategies: 2,
    betsToday: 142,
    todaysProfit: 284
  };

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.animateStats();
  }

  animateStats() {
    setTimeout(() => {
      const statCards = document.querySelectorAll('.stat-card');
      statCards.forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('scale-in');
        }, index * 150);
      });
    }, 100);
  }

  pauseStrategy(strategy: Strategy) {
    this.confirmationModal.show({
      title: 'Pause Strategy',
      message: `Are you sure you want to pause "${strategy.name}"? You can resume it anytime.`,
      confirmText: 'Pause',
      cancelText: 'Cancel',
      type: 'warning',
      icon: 'bi-pause-circle-fill'
    });

    // Subscribe to confirmation
    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      console.log('Pausing strategy:', strategy.name);
      
      // Move from active to paused
      const index = this.activeStrategies.findIndex(s => s.name === strategy.name);
      if (index > -1) {
        const pausedStrategy = { ...this.activeStrategies[index] };
        pausedStrategy.status = 'Paused';
        pausedStrategy.statusClass = 'bg-warning';
        
        this.activeStrategies.splice(index, 1);
        this.pausedStrategies.push(pausedStrategy);
        
        // Update stats
        this.stats.activeStrategies = this.activeStrategies.length;
        this.stats.pausedStrategies = this.pausedStrategies.length;
      }
      
      this.toastService.warning(
        'Strategy Paused',
        `${strategy.name} has been paused successfully`
      );
      
      // Cleanup subscription
      subscription.unsubscribe();
    });
  }

  resumeStrategy(strategy: Strategy) {
    this.confirmationModal.show({
      title: 'Resume Strategy',
      message: `Resume "${strategy.name}" and start executing bets?`,
      confirmText: 'Resume',
      cancelText: 'Cancel',
      type: 'success',
      icon: 'bi-play-circle-fill'
    });

    // Subscribe to confirmation
    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      console.log('Resuming strategy:', strategy.name);
      
      // Move from paused to active
      const index = this.pausedStrategies.findIndex(s => s.name === strategy.name);
      if (index > -1) {
        const activeStrategy = { ...this.pausedStrategies[index] };
        activeStrategy.status = 'Active';
        activeStrategy.statusClass = 'bg-success';
        
        this.pausedStrategies.splice(index, 1);
        this.activeStrategies.push(activeStrategy);
        
        // Update stats
        this.stats.activeStrategies = this.activeStrategies.length;
        this.stats.pausedStrategies = this.pausedStrategies.length;
      }
      
      this.toastService.success(
        'Strategy Resumed',
        `${strategy.name} is now active and executing bets`
      );
      
      // Cleanup subscription
      subscription.unsubscribe();
    });
  }

  editStrategy(strategy: Strategy) {
    console.log('Editing strategy:', strategy.name);
    this.toastService.info(
      'Edit Strategy',
      'Strategy editor coming soon!'
    );
  }

  deleteStrategy(strategy: Strategy) {
    this.confirmationModal.show({
      title: 'Delete Strategy',
      message: `Are you sure you want to delete "${strategy.name}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      type: 'danger',
      icon: 'bi-trash-fill'
    });

    // Subscribe to confirmation
    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      console.log('Deleting strategy:', strategy.name);
      
      // Remove from active or paused strategies
      this.activeStrategies = this.activeStrategies.filter(s => s.name !== strategy.name);
      this.pausedStrategies = this.pausedStrategies.filter(s => s.name !== strategy.name);
      
      // Update stats
      this.stats.activeStrategies = this.activeStrategies.length;
      this.stats.pausedStrategies = this.pausedStrategies.length;
      
      this.toastService.error(
        'Strategy Deleted',
        `${strategy.name} has been permanently removed`
      );
      
      // Cleanup subscription
      subscription.unsubscribe();
    });
  }
}