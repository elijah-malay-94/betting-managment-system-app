import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoadingSkeletonComponent } from '../../shared/loading-skeleton/loading-skeleton.component';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

interface DailyStats {
  date: string;
  profit: number;
  bets: number;
  wins: number;
  losses: number;
}

interface SportStats {
  sport: string;
  bets: number;
  profit: number;
  winRate: number;
  color: string;
}

interface AccountStats {
  account: string;
  profit: number;
  bets: number;
  winRate: number;
}

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, FormsModule, LoadingSkeletonComponent],
  templateUrl: './overview.component.html',
  styleUrls: ['./overview.component.css']
})
export class OverviewComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('profitChart') profitChartRef!: ElementRef;
  @ViewChild('sportChart') sportChartRef!: ElementRef;
  @ViewChild('winRateChart') winRateChartRef!: ElementRef;
  @ViewChild('accountChart') accountChartRef!: ElementRef;

  isLoading = true;
  selectedPeriod = '30days';

  profitChart: any;
  sportChart: any;
  winRateChart: any;
  accountChart: any;

  stats = {
    totalProfit: 4369.00,
    totalBets: 847,
    winRate: 62.8,
    avgOdds: 2.15,
    totalStaked: 38420.00,
    totalReturns: 42789.00,
    roi: 11.4,
    bestDay: 524.50,
    worstDay: -287.30,
    currentStreak: 5
  };

  dailyStats: DailyStats[] = [
    { date: '01/02/2024', profit: 145.50, bets: 12, wins: 8, losses: 4 },
    { date: '02/02/2024', profit: 234.80, bets: 15, wins: 10, losses: 5 },
    { date: '03/02/2024', profit: -87.30, bets: 10, wins: 4, losses: 6 },
    { date: '04/02/2024', profit: 312.40, bets: 18, wins: 12, losses: 6 },
    { date: '05/02/2024', profit: 189.20, bets: 14, wins: 9, losses: 5 },
    { date: '06/02/2024', profit: 267.90, bets: 16, wins: 11, losses: 5 },
    { date: '07/02/2024', profit: 421.30, bets: 20, wins: 14, losses: 6 },
    { date: '08/02/2024', profit: 284.00, bets: 17, wins: 11, losses: 6 }
  ];

  sportStats: SportStats[] = [
    { sport: 'Calcio', bets: 382, profit: 2145.80, winRate: 65.4, color: '#667eea' },
    { sport: 'Basket', bets: 234, profit: 1287.40, winRate: 58.1, color: '#0dcaf0' },
    { sport: 'Tennis', bets: 156, profit: 678.20, winRate: 71.2, color: '#28a745' },
    { sport: 'Baseball', bets: 75, profit: 257.60, winRate: 52.0, color: '#ffc107' }
  ];

  accountStats: AccountStats[] = [
    { account: 'Bet365', profit: 1245.80, bets: 342, winRate: 64.3 },
    { account: '1xBet', profit: 892.40, bets: 289, winRate: 58.1 },
    { account: 'Betway', profit: 2340.00, bets: 456, winRate: 71.2 },
    { account: 'William Hill', profit: -234.50, bets: 198, winRate: 45.8 },
    { account: 'Pinnacle', profit: 125.30, bets: 145, winRate: 52.4 }
  ];

  constructor() {}

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
    }, 1500);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      if (!this.isLoading) {
        this.createProfitChart();
        this.createSportChart();
        this.createWinRateChart();
        this.createAccountChart();
      }
    }, 1600);
  }

  createProfitChart() {
    const ctx = this.profitChartRef.nativeElement.getContext('2d');

    this.profitChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.dailyStats.map(d => d.date),
        datasets: [{
          label: 'Profitto Giornaliero',
          data: this.dailyStats.map(d => d.profit),
          borderColor: '#667eea',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: '#667eea',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#fff',
              font: { size: 14 }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(26, 31, 58, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#667eea',
            borderWidth: 1,
            padding: 12,
            displayColors: false,
            callbacks: {
              label: (context) => {
                const value = context.parsed.y;
                return value !== null ? `Profitto: $${value.toFixed(2)}` : '';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: false,
            grid: {
              color: 'rgba(102, 126, 234, 0.1)'
            },
            ticks: {
              color: '#fff',
              callback: (value) => '€' + value
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#fff'
            }
          }
        }
      }
    });
  }

  createSportChart() {
    const ctx = this.sportChartRef.nativeElement.getContext('2d');

    this.sportChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.sportStats.map(s => s.sport),
        datasets: [{
          data: this.sportStats.map(s => s.bets),
          backgroundColor: this.sportStats.map(s => s.color),
          borderColor: '#1a1f3a',
          borderWidth: 3,
          hoverOffset: 15
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#fff',
              padding: 15,
              font: { size: 13 }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(26, 31, 58, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#667eea',
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: (context) => {
                const sport = this.sportStats[context.dataIndex];
                return [
                  `Scommesse: ${sport.bets}`,
                  `Profitto: €${sport.profit.toFixed(2)}`,
                  `Tasso Vincita: ${sport.winRate}%`
                ];
              }
            }
          }
        }
      }
    });
  }

  createWinRateChart() {
    const ctx = this.winRateChartRef.nativeElement.getContext('2d');

    this.winRateChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.sportStats.map(s => s.sport),
        datasets: [{
          label: 'Tasso Vincita (%)',
          data: this.sportStats.map(s => s.winRate),
          backgroundColor: this.sportStats.map(s => s.color),
          borderColor: this.sportStats.map(s => s.color),
          borderWidth: 2,
          borderRadius: 8,
          barThickness: 50
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(26, 31, 58, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#667eea',
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: (context) => `Tasso Vincita: ${context.parsed.y}%`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: 'rgba(102, 126, 234, 0.1)'
            },
            ticks: {
              color: '#fff',
              callback: (value) => value + '%'
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#fff'
            }
          }
        }
      }
    });
  }

  createAccountChart() {
    const ctx = this.accountChartRef.nativeElement.getContext('2d');

    this.accountChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: this.accountStats.map(a => a.account),
        datasets: [{
          label: 'Profitto',
          data: this.accountStats.map(a => a.profit),
          backgroundColor: this.accountStats.map(a =>
            a.profit >= 0 ? 'rgba(40, 167, 69, 0.8)' : 'rgba(220, 53, 69, 0.8)'
          ),
          borderColor: this.accountStats.map(a =>
            a.profit >= 0 ? '#28a745' : '#dc3545'
          ),
          borderWidth: 2,
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(26, 31, 58, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: '#667eea',
            borderWidth: 1,
            padding: 12,
            callbacks: {
              label: (context) => {
                const account = this.accountStats[context.dataIndex];
                return [
                  `Profitto: ${account.profit.toFixed(2)}`,
                  `Scommesse: ${account.bets}`,
                  `Tasso Vincita: ${account.winRate}%`
                ];
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(102, 126, 234, 0.1)'
            },
            ticks: {
              color: '#fff',
              callback: (value) => '€' + value
            }
          },
          y: {
            grid: {
              display: false
            },
            ticks: {
              color: '#fff'
            }
          }
        }
      }
    });
  }

  changePeriod(period: string) {
    this.selectedPeriod = period;
    if (this.profitChart) {
      this.profitChart.update('active');
    }
  }

  ngOnDestroy() {
    if (this.profitChart) this.profitChart.destroy();
    if (this.sportChart) this.sportChart.destroy();
    if (this.winRateChart) this.winRateChart.destroy();
    if (this.accountChart) this.accountChart.destroy();
  }
}