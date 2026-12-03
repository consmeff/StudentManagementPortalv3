import { Component, DestroyRef, effect, model, output, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MessageService } from 'primeng/api';
import { EMPTY, Observable } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

import { HOSTEL_DIALOG_STYLE, HOSTEL_MESSAGES, HOSTEL_PAGE_COPY, HOSTEL_TOAST_SUMMARIES } from '../../../../constants/hostel.constants';
import {
  CreateReallocationRequest,
  Hostel,
  HostelBed,
  HostelRoom,
  MoveRequestDraft,
  ReallocationRequest
} from '../../../../constants/hostel.types';
import { HostelService } from '../../../../services/hostel.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { TraceabilityModule } from '../../../../shared/traceability.module';
import { resolveHttpErrorMessage } from '../../../../utility/http-error-message';

const EMPTY_MOVE_REQUEST_DRAFT: MoveRequestDraft = {
  reason: '',
  hostelId: null,
  roomId: null,
  bedId: null
};

@Component({
  selector: 'app-move-request-dialog',
  standalone: true,
  imports: [TraceabilityModule, ButtonComponent],
  templateUrl: './move-request-dialog.component.html',
  styleUrl: './move-request-dialog.component.scss'
})
export class MoveRequestDialogComponent {
  readonly visible = model(false);

  readonly requestCreated = output<ReallocationRequest>();

  readonly copy = HOSTEL_PAGE_COPY;

  readonly dialogStyle = HOSTEL_DIALOG_STYLE;

  readonly draft = signal<MoveRequestDraft>({ ...EMPTY_MOVE_REQUEST_DRAFT });

  readonly hostels = signal<Hostel[]>([]);

  readonly rooms = signal<HostelRoom[]>([]);

  readonly beds = signal<HostelBed[]>([]);

  readonly isLoadingPicker = signal(false);

  readonly isSubmitting = signal(false);

  readonly reasonError = signal<string | null>(null);

  constructor(
    private readonly hostelService: HostelService,
    private readonly messageService: MessageService,
    private readonly destroyRef: DestroyRef
  ) {
    effect(() => {
      if (this.visible()) {
        this.resetForm();
        this.loadHostels();
      }
    });
  }

  updateReason(reason: string): void {
    this.draft.update((current) => ({ ...current, reason }));
    this.reasonError.set(null);
  }

  selectHostel(hostelId: number | null): void {
    this.draft.update((current) => ({ ...current, hostelId, roomId: null, bedId: null }));
    this.rooms.set([]);
    this.beds.set([]);
    if (hostelId !== null) {
      this.loadPickerOptions(this.hostelService.getRooms(hostelId), (rooms) => this.rooms.set(rooms));
    }
  }

  selectRoom(roomId: number | null): void {
    this.draft.update((current) => ({ ...current, roomId, bedId: null }));
    this.beds.set([]);
    if (roomId !== null) {
      this.loadPickerOptions(this.hostelService.getAvailableBeds(roomId), (beds) => this.beds.set(beds));
    }
  }

  selectBed(bedId: number | null): void {
    this.draft.update((current) => ({ ...current, bedId }));
  }

  close(): void {
    this.visible.set(false);
  }

  submit(): void {
    const payload = this.buildPayload();
    if (!payload) {
      this.reasonError.set(HOSTEL_MESSAGES.moveReasonRequired);
      return;
    }

    this.isSubmitting.set(true);
    this.hostelService.createReallocationRequest(payload).pipe(
      catchError((error: unknown) => {
        this.notify('error', resolveHttpErrorMessage(error, HOSTEL_MESSAGES.moveRequestFailed));
        return EMPTY;
      }),
      finalize(() => this.isSubmitting.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((request) => {
      this.notify('success', HOSTEL_MESSAGES.moveRequestSubmitted);
      this.requestCreated.emit(request);
      this.close();
    });
  }

  private buildPayload(): CreateReallocationRequest | null {
    const { reason, roomId, bedId } = this.draft();
    const trimmedReason = reason.trim();
    if (!trimmedReason) {
      return null;
    }

    const payload: CreateReallocationRequest = { reason: trimmedReason };
    if (roomId !== null) {
      payload.room_id = roomId;
    }
    if (bedId !== null) {
      payload.bed_id = bedId;
    }
    return payload;
  }

  private resetForm(): void {
    this.draft.set({ ...EMPTY_MOVE_REQUEST_DRAFT });
    this.rooms.set([]);
    this.beds.set([]);
    this.reasonError.set(null);
  }

  private loadHostels(): void {
    this.loadPickerOptions(this.hostelService.getHostels(), (hostels) => this.hostels.set(hostels));
  }

  private loadPickerOptions<TOption>(options$: Observable<TOption[]>, applyOptions: (options: TOption[]) => void): void {
    this.isLoadingPicker.set(true);
    options$.pipe(
      catchError(() => {
        this.notify('warn', HOSTEL_MESSAGES.pickerLoadFailed);
        return EMPTY;
      }),
      finalize(() => this.isLoadingPicker.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(applyOptions);
  }

  private notify(severity: 'success' | 'warn' | 'error', detail: string): void {
    this.messageService.add({ severity, summary: HOSTEL_TOAST_SUMMARIES.hostel, detail });
  }
}
