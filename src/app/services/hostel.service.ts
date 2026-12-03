import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { environment } from '../../environments/environment';
import { SKIP_ERROR_TOAST } from '../constants/http-context.constants';
import { HOSTEL_API_PATHS, HOSTEL_PAGE_CONFIG, HOSTEL_QUERY_PARAMS } from '../constants/hostel.constants';
import {
  CreateExeat,
  CreateReallocationRequest,
  Exeat,
  Hostel,
  HostelAllocation,
  HostelBed,
  HostelListQuery,
  HostelRoom,
  PaginatedHostelResponse,
  ReallocationRequest
} from '../constants/hostel.types';

@Injectable({
  providedIn: 'root'
})
export class HostelService {
  private readonly apiRoot = environment.apiURL;

  private readonly silentErrorContext = new HttpContext().set(SKIP_ERROR_TOAST, true);

  constructor(private readonly http: HttpClient) {
  }

  getMyAllocation(): Observable<HostelAllocation | null> {
    return this.http.get<HostelAllocation | Record<string, never>>(this.buildUrl(HOSTEL_API_PATHS.studentAllocation), {
      context: this.silentErrorContext
    }).pipe(
      map((response) => this.isAllocation(response) ? response : null)
    );
  }

  getHostels(): Observable<Hostel[]> {
    const params = this.buildPickerParams();
    return this.http.get<PaginatedHostelResponse<Hostel>>(this.buildUrl(HOSTEL_API_PATHS.hostels), {
      params,
      context: this.silentErrorContext
    }).pipe(map((response) => response.data ?? []));
  }

  getRooms(hostelId: number): Observable<HostelRoom[]> {
    const params = this.buildPickerParams().set(HOSTEL_QUERY_PARAMS.hostel, String(hostelId));
    return this.http.get<PaginatedHostelResponse<HostelRoom>>(this.buildUrl(HOSTEL_API_PATHS.rooms), {
      params,
      context: this.silentErrorContext
    }).pipe(map((response) => response.data ?? []));
  }

  getAvailableBeds(roomId: number): Observable<HostelBed[]> {
    const params = this.buildPickerParams()
      .set(HOSTEL_QUERY_PARAMS.room, String(roomId))
      .set(HOSTEL_QUERY_PARAMS.available, String(true));
    return this.http.get<PaginatedHostelResponse<HostelBed>>(this.buildUrl(HOSTEL_API_PATHS.beds), {
      params,
      context: this.silentErrorContext
    }).pipe(map((response) => response.data ?? []));
  }

  getMyReallocationRequests(query: HostelListQuery): Observable<PaginatedHostelResponse<ReallocationRequest>> {
    return this.http.get<PaginatedHostelResponse<ReallocationRequest>>(this.buildUrl(HOSTEL_API_PATHS.reallocationRequests), {
      params: this.buildListParams(query),
      context: this.silentErrorContext
    });
  }

  createReallocationRequest(payload: CreateReallocationRequest): Observable<ReallocationRequest> {
    return this.http.post<ReallocationRequest>(this.buildUrl(HOSTEL_API_PATHS.reallocationRequests), payload, {
      context: this.silentErrorContext
    });
  }

  cancelReallocationRequest(requestId: number): Observable<ReallocationRequest> {
    return this.http.post<ReallocationRequest>(
      this.buildActionUrl(HOSTEL_API_PATHS.reallocationRequests, requestId, HOSTEL_API_PATHS.cancelSuffix),
      {},
      { context: this.silentErrorContext }
    );
  }

  getMyExeats(query: HostelListQuery): Observable<PaginatedHostelResponse<Exeat>> {
    return this.http.get<PaginatedHostelResponse<Exeat>>(this.buildUrl(HOSTEL_API_PATHS.exeats), {
      params: this.buildListParams(query),
      context: this.silentErrorContext
    });
  }

  getExeat(exeatId: number): Observable<Exeat> {
    return this.http.get<Exeat>(`${this.buildUrl(HOSTEL_API_PATHS.exeats)}/${exeatId}`, {
      context: this.silentErrorContext
    });
  }

  createExeat(payload: CreateExeat): Observable<Exeat> {
    return this.http.post<Exeat>(this.buildUrl(HOSTEL_API_PATHS.exeats), payload, {
      context: this.silentErrorContext
    });
  }

  cancelExeat(exeatId: number): Observable<Exeat> {
    return this.http.post<Exeat>(
      this.buildActionUrl(HOSTEL_API_PATHS.exeats, exeatId, HOSTEL_API_PATHS.cancelSuffix),
      {},
      { context: this.silentErrorContext }
    );
  }

  private buildUrl(path: string): string {
    return `${this.apiRoot}${path}`;
  }

  private buildActionUrl(path: string, id: number, action: string): string {
    return `${this.buildUrl(path)}/${id}/${action}`;
  }

  private buildPickerParams(): HttpParams {
    return new HttpParams()
      .set(HOSTEL_QUERY_PARAMS.page, String(HOSTEL_PAGE_CONFIG.defaultPageNumber))
      .set(HOSTEL_QUERY_PARAMS.pageSize, String(HOSTEL_PAGE_CONFIG.pickerPageSize));
  }

  private buildListParams(query: HostelListQuery): HttpParams {
    let params = new HttpParams()
      .set(HOSTEL_QUERY_PARAMS.page, String(query.page ?? HOSTEL_PAGE_CONFIG.defaultPageNumber));

    if (query.pageSize) {
      params = params.set(HOSTEL_QUERY_PARAMS.pageSize, String(query.pageSize));
    }
    if (query.status) {
      params = params.set(HOSTEL_QUERY_PARAMS.status, query.status);
    }
    if (query.stage) {
      params = params.set(HOSTEL_QUERY_PARAMS.stage, query.stage);
    }
    return params;
  }

  private isAllocation(response: HostelAllocation | Record<string, never> | null): response is HostelAllocation {
    return response !== null && typeof response === 'object' && 'id' in response;
  }
}
