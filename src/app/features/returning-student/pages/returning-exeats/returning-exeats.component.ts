import { DatePipe } from '@angular/common';
import { Component, DestroyRef, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { EMPTY } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';

import {
  EXEAT_STAGE_FILTER_OPTIONS,
  HOSTEL_DATE_FORMATS,
  HOSTEL_MESSAGES,
  HOSTEL_PAGE_CONFIG,
  HOSTEL_PAGE_COPY,
  HOSTEL_ROUTES,
  HOSTEL_TOAST_SUMMARIES
} from '../../../../constants/hostel.constants';
import { Exeat, ExeatStage, StatusBadge } from '../../../../constants/hostel.types';
import { HostelService } from '../../../../services/hostel.service';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { StatusIndicatorComponent } from '../../../../shared/components/status-indicator/status-indicator.component';
import { isCancellableExeat, resolveExeatStageBadge } from '../../../../utility/hostel-format';
import { resolveHttpErrorMessage } from '../../../../utility/http-error-message';
import { ExeatApplicationDialogComponent } from '../../components/exeat-application-dialog/exeat-application-dialog.component';
import { ExeatCancellationService } from '../../services/exeat-cancellation.service';

@Component({
  selector: 'app-returning-exeats',
  standalone: true,
  imports: [
    DatePipe,
    FormsModule,
    ButtonComponent,
    PaginationComponent,
    StatusIndicatorComponent,
    ExeatApplicationDialogComponent
  ],
  templateUrl: './returning-exeats.component.html',
  styleUrl: './returning-exeats.component.scss'
})
export class ReturningExeatsComponent implements OnInit {
  readonly copy = HOSTEL_PAGE_COPY;

  readonly dateFormats = HOSTEL_DATE_FORMATS;

  readonly stageFilterOptions = EXEAT_STAGE_FILTER_OPTIONS;

  readonly exeats = signal<Exeat[]>([]);

  readonly isLoading = signal(true);

  readonly selectedStage = signal<ExeatStage | null>(null);

  readonly currentPage = signal<number>(HOSTEL_PAGE_CONFIG.defaultPageNumber);

  readonly pageSize = signal<number>(HOSTEL_PAGE_CONFIG.exeatPageSize);

  readonly totalPages = signal<number>(HOSTEL_PAGE_CONFIG.defaultPageNumber);

  readonly totalExeats = signal(0);

  readonly isApplyDialogVisible = signal(false);

  constructor(
    private readonly hostelService: HostelService,
    readonly cancellation: ExeatCancellationService,
    private readonly messageService: MessageService,
    private readonly router: Router,
    private readonly destroyRef: DestroyRef
  ) {
  }

  ngOnInit(): void {
    this.loadExeats();
  }

  openApplyDialog(): void {
    this.isApplyDialogVisible.set(true);
  }

  backToHostel(): void {
    this.router.navigateByUrl(HOSTEL_ROUTES.hostelUrl).catch(() => {});
  }

  openExeat(exeat: Exeat): void {
    this.router.navigateByUrl(`${HOSTEL_ROUTES.exeatsUrl}/${exeat.id}`).catch(() => {});
  }

  filterByStage(stage: ExeatStage | null): void {
    this.selectedStage.set(stage);
    this.currentPage.set(HOSTEL_PAGE_CONFIG.defaultPageNumber);
    this.loadExeats();
  }

  goToPage(pageNumber: number): void {
    this.currentPage.set(pageNumber);
    this.loadExeats();
  }

  updatePageSize(pageSize: number): void {
    this.pageSize.set(pageSize);
    this.currentPage.set(HOSTEL_PAGE_CONFIG.defaultPageNumber);
    this.loadExeats();
  }

  onExeatCreated(): void {
    this.selectedStage.set(null);
    this.currentPage.set(HOSTEL_PAGE_CONFIG.defaultPageNumber);
    this.loadExeats();
  }

  cancelExeat(exeat: Exeat): void {
    this.cancellation.cancel(exeat, (cancelledExeat) => this.replaceExeat(cancelledExeat));
  }

  stageBadge(exeat: Exeat): StatusBadge {
    return resolveExeatStageBadge(exeat.stage);
  }

  canCancel(exeat: Exeat): boolean {
    return isCancellableExeat(exeat);
  }

  private loadExeats(): void {
    this.isLoading.set(true);
    this.hostelService.getMyExeats({
      page: this.currentPage(),
      pageSize: this.pageSize(),
      stage: this.selectedStage()
    }).pipe(
      catchError((error: unknown) => {
        this.resetExeats();
        this.messageService.add({
          severity: 'error',
          summary: HOSTEL_TOAST_SUMMARIES.exeat,
          detail: resolveHttpErrorMessage(error, HOSTEL_MESSAGES.exeatsLoadFailed)
        });
        return EMPTY;
      }),
      finalize(() => this.isLoading.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe((response) => {
      this.exeats.set(response.data ?? []);
      this.totalExeats.set(response.total ?? 0);
      this.totalPages.set(response.last_page ?? HOSTEL_PAGE_CONFIG.defaultPageNumber);
      this.currentPage.set(response.current_page ?? this.currentPage());
    });
  }

  private resetExeats(): void {
    this.exeats.set([]);
    this.totalExeats.set(0);
    this.totalPages.set(HOSTEL_PAGE_CONFIG.defaultPageNumber);
  }

  private replaceExeat(updatedExeat: Exeat): void {
    this.exeats.update((exeats) => exeats.map((exeat) => exeat.id === updatedExeat.id ? updatedExeat : exeat));
  }
}
