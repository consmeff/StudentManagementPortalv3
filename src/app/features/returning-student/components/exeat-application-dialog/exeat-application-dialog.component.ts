import { Component, DestroyRef, effect, model, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MessageService } from 'primeng/api';
import { EMPTY } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

import {
  EXEAT_TYPE_OPTIONS,
  HOSTEL_DIALOG_STYLE,
  HOSTEL_MESSAGES,
  HOSTEL_PAGE_COPY,
  HOSTEL_TOAST_SUMMARIES
} from '../../../../constants/hostel.constants';
import { CreateExeat, Exeat, ExeatApplicationDraft } from '../../../../constants/hostel.types';
import { HostelService } from '../../../../services/hostel.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { TraceabilityModule } from '../../../../shared/traceability.module';
import { isReturnAfterDeparture, toIsoDateTime } from '../../../../utility/hostel-format';
import { resolveHttpErrorMessage } from '../../../../utility/http-error-message';

const EMPTY_EXEAT_DRAFT: ExeatApplicationDraft = {
  exeatType: null,
  reason: '',
  destination: '',
  contactPhone: '',
  guardianName: '',
  guardianPhone: '',
  departAt: '',
  returnAt: ''
};

@Component({
  selector: 'app-exeat-application-dialog',
  standalone: true,
  imports: [TraceabilityModule, ButtonComponent],
  templateUrl: './exeat-application-dialog.component.html',
  styleUrl: './exeat-application-dialog.component.scss'
})
export class ExeatApplicationDialogComponent {
  readonly visible = model(false);

  readonly exeatCreated = output<Exeat>();

  readonly copy = HOSTEL_PAGE_COPY;

  readonly dialogStyle = HOSTEL_DIALOG_STYLE;

  readonly exeatTypeOptions = EXEAT_TYPE_OPTIONS;

  readonly draft = signal<ExeatApplicationDraft>({ ...EMPTY_EXEAT_DRAFT });

  readonly isSubmitting = signal(false);

  readonly validationMessage = signal<string | null>(null);

  constructor(
    private readonly hostelService: HostelService,
    private readonly messageService: MessageService,
    private readonly destroyRef: DestroyRef
  ) {
    effect(() => {
      if (this.visible()) {
        this.draft.set({ ...EMPTY_EXEAT_DRAFT });
        this.validationMessage.set(null);
      }
    });
  }

  updateField<TKey extends keyof ExeatApplicationDraft>(key: TKey, value: ExeatApplicationDraft[TKey]): void {
    this.draft.update((current) => ({ ...current, [key]: value }));
    this.validationMessage.set(null);
  }

  close(): void {
    this.visible.set(false);
  }

  submit(): void {
    const validationMessage = this.validateDraft(this.draft());
    if (validationMessage) {
      this.validationMessage.set(validationMessage);
      return;
    }

    this.isSubmitting.set(true);
    this.hostelService.createExeat(this.buildPayload(this.draft())).pipe(
      catchError((error: unknown) => {
        this.notify('error', resolveHttpErrorMessage(error, HOSTEL_MESSAGES.exeatSubmitFailed));
        return EMPTY;
      }),
      finalize(() => this.isSubmitting.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((exeat) => {
      this.notify('success', HOSTEL_MESSAGES.exeatSubmitted);
      this.exeatCreated.emit(exeat);
      this.close();
    });
  }

  private validateDraft(draft: ExeatApplicationDraft): string | null {
    const requiredValues = [draft.reason, draft.destination, draft.contactPhone, draft.departAt, draft.returnAt];
    const hasMissingValue = draft.exeatType === null || requiredValues.some((value) => value.trim().length === 0);
    if (hasMissingValue) {
      return HOSTEL_MESSAGES.exeatIncomplete;
    }
    if (!isReturnAfterDeparture(draft.departAt, draft.returnAt)) {
      return HOSTEL_MESSAGES.exeatReturnBeforeDeparture;
    }
    return null;
  }

  private buildPayload(draft: ExeatApplicationDraft): CreateExeat {
    const payload: CreateExeat = {
      exeat_type: draft.exeatType!,
      reason: draft.reason.trim(),
      destination: draft.destination.trim(),
      contact_phone: draft.contactPhone.trim(),
      depart_at: toIsoDateTime(draft.departAt),
      return_at: toIsoDateTime(draft.returnAt)
    };

    const guardianName = draft.guardianName.trim();
    const guardianPhone = draft.guardianPhone.trim();
    if (guardianName) {
      payload.guardian_name = guardianName;
    }
    if (guardianPhone) {
      payload.guardian_phone = guardianPhone;
    }
    return payload;
  }

  private notify(severity: 'success' | 'error', detail: string): void {
    this.messageService.add({ severity, summary: HOSTEL_TOAST_SUMMARIES.exeat, detail });
  }
}
