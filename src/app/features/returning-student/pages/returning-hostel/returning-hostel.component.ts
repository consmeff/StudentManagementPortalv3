import { DatePipe } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { EMPTY } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

import {
  HOSTEL_DATE_FORMATS,
  HOSTEL_MESSAGES,
  HOSTEL_PAGE_CONFIG,
  HOSTEL_PAGE_COPY,
  HOSTEL_ROUTES,
  HOSTEL_TOAST_SUMMARIES
} from '../../../../constants/hostel.constants';
import { HostelAllocation, ReallocationRequest, StatusBadge } from '../../../../constants/hostel.types';
import { HostelService } from '../../../../services/hostel.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { StatusIndicatorComponent } from '../../../../shared/components/status-indicator/status-indicator.component';
import {
  describeBedLocation,
  describePreferredPlace,
  isCancellableReallocation,
  resolveReallocationStatusBadge
} from '../../../../utility/hostel-format';
import { resolveHttpErrorMessage } from '../../../../utility/http-error-message';
import { MoveRequestDialogComponent } from '../../components/move-request-dialog/move-request-dialog.component';

@Component({
  selector: 'app-returning-hostel',
  standalone: true,
  imports: [DatePipe, ButtonComponent, StatusIndicatorComponent, MoveRequestDialogComponent],
  templateUrl: './returning-hostel.component.html',
  styleUrl: './returning-hostel.component.scss'
})
export class ReturningHostelComponent implements OnInit {
  readonly copy = HOSTEL_PAGE_COPY;

  readonly dateFormats = HOSTEL_DATE_FORMATS;

  readonly allocation = signal<HostelAllocation | null>(null);

  readonly requests = signal<ReallocationRequest[]>([]);

  readonly isLoadingAllocation = signal(true);

  readonly isLoadingRequests = signal(true);

  readonly cancellingRequestId = signal<number | null>(null);

  readonly isMoveDialogVisible = signal(false);

  readonly hasPendingRequest = computed(() => this.requests().some((request) => isCancellableReallocation(request)));

  readonly canRequestMove = computed(() => this.allocation() !== null && !this.hasPendingRequest());

  constructor(
    private readonly hostelService: HostelService,
    private readonly messageService: MessageService,
    private readonly router: Router,
    private readonly destroyRef: DestroyRef
  ) {
  }

  ngOnInit(): void {
    this.loadAllocation();
    this.loadRequests();
  }

  openMoveDialog(): void {
    this.isMoveDialogVisible.set(true);
  }

  openExeats(): void {
    this.router.navigateByUrl(HOSTEL_ROUTES.exeatsUrl).catch(() => {});
  }

  onRequestCreated(request: ReallocationRequest): void {
    this.requests.update((requests) => [request, ...requests]);
  }

  cancelRequest(request: ReallocationRequest): void {
    if (this.cancellingRequestId() !== null) {
      return;
    }

    this.cancellingRequestId.set(request.id);
    this.hostelService.cancelReallocationRequest(request.id).pipe(
      catchError((error: unknown) => {
        this.notify('error', resolveHttpErrorMessage(error, HOSTEL_MESSAGES.moveRequestCancelFailed));
        return EMPTY;
      }),
      finalize(() => this.cancellingRequestId.set(null)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((cancelledRequest) => {
      this.replaceRequest(cancelledRequest);
      this.notify('success', HOSTEL_MESSAGES.moveRequestCancelled);
    });
  }

  statusBadge(request: ReallocationRequest): StatusBadge {
    return resolveReallocationStatusBadge(request.status);
  }

  currentPlace(request: ReallocationRequest): string {
    return describeBedLocation(request.current);
  }

  preferredPlace(request: ReallocationRequest): string {
    return describePreferredPlace(request);
  }

  allocatedPlace(request: ReallocationRequest): string {
    return describeBedLocation(request.allocated);
  }

  canCancel(request: ReallocationRequest): boolean {
    return isCancellableReallocation(request);
  }

  private loadAllocation(): void {
    this.isLoadingAllocation.set(true);
    this.hostelService.getMyAllocation().pipe(
      catchError((error: unknown) => {
        this.notify('error', resolveHttpErrorMessage(error, HOSTEL_MESSAGES.allocationLoadFailed));
        return EMPTY;
      }),
      finalize(() => this.isLoadingAllocation.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((allocation) => this.allocation.set(allocation));
  }

  private loadRequests(): void {
    this.isLoadingRequests.set(true);
    this.hostelService.getMyReallocationRequests({
      page: HOSTEL_PAGE_CONFIG.defaultPageNumber,
      pageSize: HOSTEL_PAGE_CONFIG.reallocationPageSize
    }).pipe(
      catchError((error: unknown) => {
        this.notify('error', resolveHttpErrorMessage(error, HOSTEL_MESSAGES.requestsLoadFailed));
        return EMPTY;
      }),
      finalize(() => this.isLoadingRequests.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((response) => this.requests.set(response.data ?? []));
  }

  private replaceRequest(updatedRequest: ReallocationRequest): void {
    this.requests.update((requests) =>
      requests.map((request) => request.id === updatedRequest.id ? updatedRequest : request)
    );
  }

  private notify(severity: 'success' | 'error', detail: string): void {
    this.messageService.add({ severity, summary: HOSTEL_TOAST_SUMMARIES.hostel, detail });
  }
}
