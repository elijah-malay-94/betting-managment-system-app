import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loading-skeleton.component.html',
  styleUrls: ['./loading-skeleton.component.css']
})
export class LoadingSkeletonComponent {
  @Input() type: 'card' | 'table' | 'list' | 'stat' | 'text' = 'card';
  @Input() count: number = 1;
  @Input() height: string = '200px';

  get items(): number[] {
    return Array(this.count).fill(0).map((_, i) => i);
  }
}
