import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ConfirmationConfig {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info' | 'success';
  icon?: string;
}

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirmation-modal.component.html',
  styleUrls: ['./confirmation-modal.component.css']
})
export class ConfirmationModalComponent {
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  config: ConfirmationConfig = {
    title: 'Conferma Azione',
    message: 'Sei sicuro di voler procedere?',
    confirmText: 'Conferma',
    cancelText: 'Annulla',
    type: 'warning',
    icon: 'bi-exclamation-triangle-fill'
  };

  isVisible = false;

  show(config: Partial<ConfirmationConfig>) {
    this.config = { ...this.config, ...config };
    this.isVisible = true;

    const modalElement = document.getElementById('confirmationModal');
    if (modalElement) {
      const modal = new (window as any).bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  hide() {
    this.isVisible = false;
    const modalElement = document.getElementById('confirmationModal');
    if (modalElement) {
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (modal) {
        modal.hide();
      }
    }
  }

  onConfirm() {
    this.confirmed.emit();
    this.hide();
  }

  onCancel() {
    this.cancelled.emit();
    this.hide();
  }

  getTypeClass(): string {
    switch (this.config.type) {
      case 'danger': return 'text-danger';
      case 'warning': return 'text-warning';
      case 'info': return 'text-info';
      case 'success': return 'text-success';
      default: return 'text-warning';
    }
  }

  getButtonClass(): string {
    switch (this.config.type) {
      case 'danger': return 'btn-danger';
      case 'warning': return 'btn-warning';
      case 'info': return 'btn-info';
      case 'success': return 'btn-success';
      default: return 'btn-warning';
    }
  }

  getIcon(): string {
    if (this.config.icon) {
      return this.config.icon;
    }

    switch (this.config.type) {
      case 'danger': return 'bi-exclamation-octagon-fill';
      case 'warning': return 'bi-exclamation-triangle-fill';
      case 'info': return 'bi-info-circle-fill';
      case 'success': return 'bi-check-circle-fill';
      default: return 'bi-exclamation-triangle-fill';
    }
  }
}