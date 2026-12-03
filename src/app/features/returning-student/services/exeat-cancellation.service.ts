import { Injectable, signal } from '@angular/core';
import { MessageService } from 'primeng/api';
import { EMPTY } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

import { HOSTEL_MESSAGES, HOSTEL_TOAST_SUMMARIES } from '../../../constants/hostel.constants';
import { Exeat } from '../../../constants/hostel.types';
import { HostelService } from '../../../services/hostel.service';
import { resolveHttpErrorMessage } from '../../../utility/http-error-message';

@Injectable({
  providedIn: 'root'
})
export class ExeatCancellationService {
  readonly cancellingExeatId = signal<number | null>(null);

  constructor(
    private readonly hostelService: HostelService,
    private readonly messageService: MessageService
  ) {
  }

  isCancelling(exeat: Exeat): boolean {
    return this.cancellingExeatId() === exeat.id;
  }

  cancel(exeat: Exeat, onCancelled: (cancelledExeat: Exeat) => void): void {
    if (this.cancellingExeatId() !== null) {
      return;
    }

    this.cancellingExeatId.set(exeat.id);
    this.hostelService.cancelExeat(exeat.id).pipe(
      catchError((error: unknown) => {
        this.notify('error', resolveHttpErrorMessage(error, HOSTEL_MESSAGES.exeatCancelFailed));
        return EMPTY;
      }),
      finalize(() => this.cancellingExeatId.set(null))
    ).subscribe((cancelledExeat) => {
      onCancelled(cancelledExeat);
      this.notify('success', HOSTEL_MESSAGES.exeatCancelled);
    });
  }

  private notify(severity: 'success' | 'error', detail: string): void {
    this.messageService.add({ severity, summary: HOSTEL_TOAST_SUMMARIES.exeat, detail });
  }
}
