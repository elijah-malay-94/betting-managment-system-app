import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface IPAddress {
  id: number;
  address: string;
  location: string;
  status: 'active' | 'idle' | 'error';
  assignedAccount: string | null;
  lastUsed: string;
  dataUsage: number;
}

@Component({
  selector: 'app-ip-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ip-management.component.html',
  styleUrls: ['./ip-management.component.css']
})
export class IpManagementComponent {
  ipAddresses: IPAddress[] = [
    {
      id: 1,
      address: '192.168.1.101',
      location: 'New York, USA',
      status: 'active',
      assignedAccount: 'Bet365',
      lastUsed: '2 min fa',
      dataUsage: 78
    },
    {
      id: 2,
      address: '192.168.1.102',
      location: 'Londra, UK',
      status: 'active',
      assignedAccount: '1xBet',
      lastUsed: '5 min fa',
      dataUsage: 65
    },
    {
      id: 3,
      address: '192.168.1.103',
      location: 'Toronto, CA',
      status: 'idle',
      assignedAccount: null,
      lastUsed: '1 ora fa',
      dataUsage: 12
    },
    {
      id: 4,
      address: '192.168.1.104',
      location: 'Sydney, AU',
      status: 'active',
      assignedAccount: 'Betway',
      lastUsed: '1 min fa',
      dataUsage: 92
    },
    {
      id: 5,
      address: '192.168.1.105',
      location: 'Berlino, DE',
      status: 'active',
      assignedAccount: 'William Hill',
      lastUsed: '10 min fa',
      dataUsage: 45
    }
  ];

  getStatusClass(status: string): string {
    switch (status) {
      case 'active': return 'bg-success';
      case 'idle': return 'bg-warning';
      case 'error': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'active': return 'Attivo';
      case 'idle': return 'Inattivo';
      case 'error': return 'Errore';
      default: return status;
    }
  }
}