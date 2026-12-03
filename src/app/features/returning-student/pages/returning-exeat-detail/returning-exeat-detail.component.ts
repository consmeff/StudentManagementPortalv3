import { DatePipe } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { EMPTY, Observable } from 'rxjs';
import { catchError, finalize, map, switchMap, tap } from 'rxjs/operators';

import {
  EMPTY_VALUE_PLACEHOLDER,
  HOSTEL_DATE_FORMATS,
  HOSTEL_MESSAGES,
  HOSTEL_PAGE_COPY,
  HOSTEL_ROUTES
} from '../../../../constants/hostel.constants';
import { Exeat, StatusBadge } from '../../../../constants/hostel.types';
import { HostelService } from '../../../../services/hostel.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { StatusIndicatorComponent } from '../../../../shared/components/status-indicator/status-indicator.component';
import { isCancellableExeat, resolveExeatStageBadge } from '../../../../utility/hostel-format';
import { resolveHttpErrorMessage } from '../../../../utility/http-error-message';
import { ExeatCancellationService } from '../../services/exeat-cancellation.service';

@Component({
  selector: 'app-returning-exeat-detail',
  standalone: true,
  imports: [DatePipe, ButtonComponent, StatusIndicatorComponent],
  templateUrl: './returning-exeat-detail.component.html',
  styleUrl: './returning-exeat-detail.component.scss'
})
export class ReturningExeatDetailComponent implements OnInit {
  readonly copy = HOSTEL_PAGE_COPY;

  readonly dateFormats = HOSTEL_DATE_FORMATS;

  readonly emptyValue = EMPTY_VALUE_PLACEHOLDER;

  readonly exeat = signal<Exeat | null>(null);

  readonly isLoading = signal(true);

  readonly loadError = signal<string | null>(null);

  readonly stageBadge = computed<StatusBadge | null>(() => {
    const currentExeat = this.exeat();
    return currentExeat ? resolveExeatStageBadge(currentExeat.stage) : null;
  });

  readonly canCancel = computed(() => {
    const currentExeat = this.exeat();
    return currentExeat !== null && isCancellableExeat(currentExeat);
  });

  readonly nightsExcused = computed(() => this.exeat()?.nights_excused ?? []);

  constructor(
    private readonly hostelService: HostelService,
    readonly cancellation: ExeatCancellationService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly destroyRef: DestroyRef
  ) {
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      map((params) => Number(params.get(HOSTEL_ROUTES.exeatIdParam))),
      tap(() => {
        this.isLoading.set(true);
        this.loadError.set(null);
      }),
      switchMap((exeatId) => this.isValidExeatId(exeatId) ? this.loadExeat(exeatId) : this.rejectInvalidExeatId()),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((exeat) => this.exeat.set(exeat));
  }

  backToExeats(): void {
    this.router.navigateByUrl(HOSTEL_ROUTES.exeatsUrl).catch(() => {});
  }

  cancelExeat(): void {
    const currentExeat = this.exeat();
    if (!currentExeat) {
      return;
    }
    this.cancellation.cancel(currentExeat, (cancelledExeat) => this.exeat.set(cancelledExeat));
  }

  private isValidExeatId(exeatId: number): boolean {
    return Number.isInteger(exeatId) && exeatId > 0;
  }

  private rejectInvalidExeatId(): Observable<Exeat> {
    this.loadError.set(HOSTEL_MESSAGES.exeatLoadFailed);
    this.isLoading.set(false);
    return EMPTY;
  }

  private loadExeat(exeatId: number): Observable<Exeat> {
    return this.hostelService.getExeat(exeatId).pipe(
      catchError((error: unknown) => {
        this.exeat.set(null);
        this.loadError.set(resolveHttpErrorMessage(error, HOSTEL_MESSAGES.exeatLoadFailed));
        return EMPTY;
      }),
      finalize(() => this.isLoading.set(false))
    );
  }
}
