import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { ConfirmationConfig } from '../components/shared/confirmation-modal/confirmation-modal.component';

@Injectable({
  providedIn: 'root'
})
export class ConfirmationService {
  private confirmationSubject = new Subject<ConfirmationConfig>();

  confirmation$ = this.confirmationSubject.asObservable();

  confirm(config: ConfirmationConfig): Promise<boolean> {
    return new Promise((resolve) => {
      const confirmationConfig = {
        ...config,
        onConfirm: () => resolve(true),
        onCancel: () => resolve(false)
      };

      this.confirmationSubject.next(confirmationConfig);
    });
  }

  deleteConfirmation(itemName: string): Promise<boolean> {
    return this.confirm({
      title: 'Conferma Eliminazione',
      message: `Sei sicuro di voler eliminare "${itemName}"? Questa azione non può essere annullata.`,
      confirmText: 'Elimina',
      cancelText: 'Annulla',
      type: 'danger',
      icon: 'bi-trash-fill'
    });
  }

  pauseConfirmation(itemName: string): Promise<boolean> {
    return this.confirm({
      title: 'Metti in Pausa la Strategia',
      message: `Sei sicuro di voler mettere in pausa "${itemName}"? Puoi riprenderla in qualsiasi momento.`,
      confirmText: 'Metti in Pausa',
      cancelText: 'Annulla',
      type: 'warning',
      icon: 'bi-pause-circle-fill'
    });
  }

  resumeConfirmation(itemName: string): Promise<boolean> {
    return this.confirm({
      title: 'Riprendi Strategia',
      message: `Riprendere "${itemName}" e iniziare a eseguire scommesse?`,
      confirmText: 'Riprendi',
      cancelText: 'Annulla',
      type: 'success',
      icon: 'bi-play-circle-fill'
    });
  }
}