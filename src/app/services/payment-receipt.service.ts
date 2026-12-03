import { HttpResponse } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { MessageService } from 'primeng/api';
import { EMPTY, Observable, from } from 'rxjs';
import { catchError, concatMap, finalize, map, tap } from 'rxjs/operators';

import { PAYMENT_PAGE_CONFIG } from '../constants/payment-page.constants';
import { PAYMENT_RECEIPT_DOWNLOAD } from '../constants/payment-receipt.constants';
import { PaymentHistoryItem } from '../data/application/payment.data';
import { downloadBlobResponse } from '../utility/file-download';
import { isSuccessfulPaymentStatus } from '../utility/payment-format';
import { ApplicationService } from './application.service';

@Injectable({
  providedIn: 'root'
})
export class PaymentReceiptService {
  readonly activeDownloadKey = signal<string | null>(null);

  constructor(
    private readonly appService: ApplicationService,
    private readonly messageService: MessageService
  ) {
  }

  isDownloading(downloadKey: string): boolean {
    return this.activeDownloadKey() === downloadKey;
  }

  downloadReceipt(referenceId: string): void {
    const trimmedReferenceId = referenceId.trim();
    if (trimmedReferenceId.length === 0 || this.activeDownloadKey() !== null) {
      return;
    }

    this.runDownload(trimmedReferenceId, this.fetchAndSaveReceipt(trimmedReferenceId));
  }

  downloadTuitionReceipt(sessionId: string | null = null): void {
    if (this.activeDownloadKey() !== null) {
      return;
    }

    const tuitionReceiptDownload = this.appService.getTuitionReceipt(sessionId).pipe(
      tap((response) => this.saveFile(response, this.buildFileName(PAYMENT_RECEIPT_DOWNLOAD.tuitionReceiptFileName))),
      catchError(() => {
        this.warnTuitionReceiptFailed();
        return EMPTY;
      })
    );

    this.runDownload(PAYMENT_RECEIPT_DOWNLOAD.tuitionReceiptDownloadKey, tuitionReceiptDownload);
  }

  downloadReceiptsForPaymentType(paymentTypeKeyword: string, options: { latestOnly: boolean }): void {
    const normalizedKeyword = this.normalizePaymentType(paymentTypeKeyword);
    if (normalizedKeyword.length === 0 || this.activeDownloadKey() !== null) {
      return;
    }

    const receiptDownloads = this.findCompletedReferenceIds(normalizedKeyword).pipe(
      map((referenceIds) => (options.latestOnly ? referenceIds.slice(0, 1) : referenceIds)),
      tap((referenceIds) => this.warnWhenNothingToDownload(referenceIds)),
      concatMap((referenceIds) => from(referenceIds)),
      concatMap((referenceId) => this.fetchAndSaveReceipt(referenceId))
    );

    this.runDownload(normalizedKeyword, receiptDownloads);
  }

  private runDownload(downloadKey: string, download$: Observable<unknown>): void {
    this.activeDownloadKey.set(downloadKey);
    download$.pipe(
      catchError(() => EMPTY),
      finalize(() => this.activeDownloadKey.set(null))
    ).subscribe();
  }

  private fetchAndSaveReceipt(referenceId: string): Observable<HttpResponse<Blob>> {
    return this.appService.getPaymentReceipt(referenceId).pipe(
      tap((response) => this.saveFile(response, this.buildFileName(`payment-receipt-${referenceId}`))),
      catchError(() => {
        this.warnDownloadFailed(referenceId);
        return EMPTY;
      })
    );
  }

  private warnDownloadFailed(referenceId: string): void {
    this.messageService.add({
      severity: 'error',
      summary: PAYMENT_RECEIPT_DOWNLOAD.toastSummary,
      detail: `${PAYMENT_RECEIPT_DOWNLOAD.downloadFailedDetail} ${referenceId}.`
    });
  }

  private warnTuitionReceiptFailed(): void {
    this.messageService.add({
      severity: 'error',
      summary: PAYMENT_RECEIPT_DOWNLOAD.toastSummary,
      detail: PAYMENT_RECEIPT_DOWNLOAD.tuitionReceiptFailedDetail
    });
  }

  private buildFileName(baseName: string): string {
    return `${baseName}.${PAYMENT_PAGE_CONFIG.defaultReceiptExtension}`;
  }

  private saveFile(response: HttpResponse<Blob>, fallbackFileName: string): void {
    const saved = downloadBlobResponse(response, fallbackFileName);

    if (!saved) {
      this.messageService.add({
        severity: 'warn',
        summary: PAYMENT_RECEIPT_DOWNLOAD.toastSummary,
        detail: PAYMENT_RECEIPT_DOWNLOAD.emptyFileDetail
      });
    }
  }

  private findCompletedReferenceIds(normalizedKeyword: string): Observable<string[]> {
    return this.appService.getPayments({
      page: PAYMENT_PAGE_CONFIG.defaultPageNumber,
      pageSize: PAYMENT_RECEIPT_DOWNLOAD.lookupPageSize,
      ordering: PAYMENT_RECEIPT_DOWNLOAD.lookupOrdering,
      search: null
    }).pipe(
      map((response) => response.results
        .filter((payment) => this.isCompletedPaymentOfType(payment, normalizedKeyword))
        .map((payment) => payment.ref_id.trim()))
    );
  }

  private isCompletedPaymentOfType(payment: PaymentHistoryItem, normalizedKeyword: string): boolean {
    return payment.ref_id.trim().length > 0
      && isSuccessfulPaymentStatus(payment.status)
      && this.normalizePaymentType(payment.payment_type).includes(normalizedKeyword);
  }

  private normalizePaymentType(paymentType: string): string {
    return paymentType
      .toLowerCase()
      .replace(PAYMENT_RECEIPT_DOWNLOAD.paymentTypeSeparatorPattern, PAYMENT_RECEIPT_DOWNLOAD.paymentTypeSeparatorReplacement)
      .trim();
  }

  private warnWhenNothingToDownload(referenceIds: ReadonlyArray<string>): void {
    if (referenceIds.length > 0) {
      return;
    }

    this.messageService.add({
      severity: 'info',
      summary: PAYMENT_RECEIPT_DOWNLOAD.toastSummary,
      detail: PAYMENT_RECEIPT_DOWNLOAD.noCompletedPaymentsDetail
    });
  }
}
