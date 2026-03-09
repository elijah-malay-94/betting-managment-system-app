import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConfirmationModalComponent } from '../../shared/confirmation-modal/confirmation-modal.component';
import { BetWizardComponent } from '../../modals/bet-wizard/bet-wizard.component';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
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
  imports: [CommonModule, ConfirmationModalComponent, BetWizardComponent, EmptyStateComponent],
  templateUrl: './bet-automation.component.html',
  styleUrls: ['./bet-automation.component.css']
})
export class BetAutomationComponent implements OnInit {
  @ViewChild(ConfirmationModalComponent) confirmationModal!: ConfirmationModalComponent;

  activeStrategies: Strategy[] = [
    {
      name: 'Scanner Scommesse di Valore',
      description: 'Calcio - Oltre 2.5 Goal',
      type: 'Scommessa di Valore',
      typeClass: 'bg-info',
      accounts: '3 conti',
      betsToday: 47,
      winRate: 64,
      profitLoss: 142.50,
      status: 'Attiva',
      statusClass: 'bg-success'
    },
    {
      name: 'Cercatore Arbitraggi',
      description: 'Multi-sport',
      type: 'Arbitraggio',
      typeClass: 'bg-success',
      accounts: '5 conti',
      betsToday: 28,
      winRate: 100,
      profitLoss: 86.20,
      status: 'Attiva',
      statusClass: 'bg-success'
    },
    {
      name: 'Abbinatore Quote Live',
      description: 'Tennis - Live',
      type: 'Scommessa Abbinata',
      typeClass: 'bg-warning',
      accounts: '2 conti',
      betsToday: 67,
      winRate: 58,
      profitLoss: 55.30,
      status: 'Attiva',
      statusClass: 'bg-success'
    }
  ];

  pausedStrategies: Strategy[] = [
    {
      name: 'Strategia Outsider NBA',
      description: 'Basket - NBA',
      type: 'Scommessa di Sistema',
      typeClass: 'bg-primary',
      accounts: '2 conti',
      betsToday: 234,
      winRate: 42,
      profitLoss: -128.40,
      status: 'In Pausa',
      statusClass: 'bg-warning'
    },
    {
      name: 'Scanner Handicap Asiatico',
      description: 'Calcio - Premier League',
      type: 'Scommessa di Valore',
      typeClass: 'bg-info',
      accounts: '3 conti',
      betsToday: 89,
      winRate: 51,
      profitLoss: 24.60,
      status: 'In Pausa',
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
    this.updateStats();
  }

  updateStats() {
    this.stats.activeStrategies = this.activeStrategies.length;
    this.stats.pausedStrategies = this.pausedStrategies.length;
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
      title: 'Metti in Pausa la Strategia',
      message: `Sei sicuro di voler mettere in pausa "${strategy.name}"? Puoi riprenderla in qualsiasi momento.`,
      confirmText: 'Metti in Pausa',
      cancelText: 'Annulla',
      type: 'warning',
      icon: 'bi-pause-circle-fill'
    });

    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      const index = this.activeStrategies.findIndex(s => s.name === strategy.name);
      if (index > -1) {
        const pausedStrategy = { ...this.activeStrategies[index] };
        pausedStrategy.status = 'In Pausa';
        pausedStrategy.statusClass = 'bg-warning';

        this.activeStrategies.splice(index, 1);
        this.pausedStrategies.push(pausedStrategy);

        this.updateStats();
      }

      this.toastService.warning(
        'Strategia in Pausa',
        `${strategy.name} è stata messa in pausa con successo`
      );

      subscription.unsubscribe();
    });
  }

  resumeStrategy(strategy: Strategy) {
    this.confirmationModal.show({
      title: 'Riprendi Strategia',
      message: `Riprendere "${strategy.name}" e iniziare a eseguire scommesse?`,
      confirmText: 'Riprendi',
      cancelText: 'Annulla',
      type: 'success',
      icon: 'bi-play-circle-fill'
    });

    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      const index = this.pausedStrategies.findIndex(s => s.name === strategy.name);
      if (index > -1) {
        const activeStrategy = { ...this.pausedStrategies[index] };
        activeStrategy.status = 'Attiva';
        activeStrategy.statusClass = 'bg-success';

        this.pausedStrategies.splice(index, 1);
        this.activeStrategies.push(activeStrategy);

        this.updateStats();
      }

      this.toastService.success(
        'Strategia Ripresa',
        `${strategy.name} è ora attiva e sta eseguendo scommesse`
      );

      subscription.unsubscribe();
    });
  }

  editStrategy(strategy: Strategy) {
    this.toastService.info(
      'Modifica Strategia',
      'Editor strategie in arrivo!'
    );
  }

  deleteStrategy(strategy: Strategy) {
    this.confirmationModal.show({
      title: 'Elimina Strategia',
      message: `Sei sicuro di voler eliminare "${strategy.name}"? Questa azione non può essere annullata.`,
      confirmText: 'Elimina',
      cancelText: 'Annulla',
      type: 'danger',
      icon: 'bi-trash-fill'
    });

    const subscription = this.confirmationModal.confirmed.subscribe(() => {
      this.activeStrategies = this.activeStrategies.filter(s => s.name !== strategy.name);
      this.pausedStrategies = this.pausedStrategies.filter(s => s.name !== strategy.name);

      this.updateStats();

      this.toastService.error(
        'Strategia Eliminata',
        `${strategy.name} è stata rimossa definitivamente`
      );

      subscription.unsubscribe();
    });
  }

  openWizard() {
    const wizardButton = document.querySelector('[data-bs-target="#betWizardModal"]') as HTMLElement;
    if (wizardButton) {
      wizardButton.click();
    }
  }
}