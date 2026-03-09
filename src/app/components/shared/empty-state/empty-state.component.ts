import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.css']
})
export class EmptyStateComponent {
  @Input() icon: string = 'bi-inbox';
  @Input() title: string = 'No Data Available';
  @Input() message: string = 'There is nothing to display at the moment.';
  @Input() actionText?: string;
  @Input() actionIcon?: string = 'bi-plus-circle';
  @Input() type: 'default' | 'search' | 'error' | 'success' = 'default';
}
