import { Injectable } from '@angular/core';
import { HttpClient, HttpContext, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { SKIP_ERROR_TOAST } from '../constants/http-context.constants';
import { PAYMENT_PAGE_CONFIG } from '../constants/payment-page.constants';
import { AcceptanceFee } from '../data/application/acceptance-fee.dto';
import { CountryDTO, StatesDTO, LGADTO } from '../data/application/location.dto';
import { PasswordChangePayload } from '../data/application/password-change.dto';
import {
  PaginatedPaymentsResponse,
  PaymentHistoryItem,
  PaymentReceiptVerification,
  PaymentRefResponse
} from '../data/application/payment.data';
import { PreRegistrationDataDTO } from '../data/application/preregistrationdatadto';
import { RegistrantDataDTO, StudentSingleResponse } from '../data/application/registrantdatadto';
import { StudentDashboardResponse } from '../data/application/student-dashboard.dto';
import { StudentCgpaTrendResponse } from '../data/application/student-cgpa-trend.dto';
import {
  StudentHostelAllocation,
  StudentHostelListResponse,
  StudentHostelOption,
  StudentHostelRoomOption
} from '../data/application/student-hostel.dto';
import { StudentResultsResponse } from '../data/application/student-results.dto';
import { StudentProfileUpdatePayload } from '../data/application/student-profile.dto';
import {
  StudentFeePartPaymentConfig,
  StudentFeePartPaymentEntry,
  StudentFeePaymentPayload,
  StudentFeePlan,
  StudentFeePlanResponse,
  StudentSchoolFeePaymentStatus,
  StudentSchoolFeeStatus
} from '../data/application/student-fees.dto';
import { selectStudentFeePlan } from '../utility/student-fees-plan';
import {
  AvailableCoursesResponse,
  RegisterCoursesPayload,
  RegisteredCoursesResponse
} from '../data/application/courseregistration.dto';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private readonly apiRoot = environment.apiURL;

  private readonly paymentsEndpoint = `${this.apiRoot}/api/v1/payments/payments`;

  private readonly studentFeesEndpoint = `${this.apiRoot}/api/v1/payments/student-fees`;

  private readonly payStudentFeeEndpoint = `${this.apiRoot}/api/v1/students/pay-fee`;

  private readonly tuitionReceiptEndpoint = `${this.apiRoot}/api/v1/students/tuition-receipt`;

  private readonly acceptanceFeeEndpoint = `${this.apiRoot}/api/v1/applicants/acceptance-fee`;

  private readonly changePasswordEndpoint = `${this.apiRoot}/password/change`;

  private readonly studentProfileEndpoint = `${this.apiRoot}/api/v1/students/single`;

  private readonly studentProfileUpdateEndpoint = `${this.apiRoot}/api/v1/students/profile`;

  private readonly studentHostelAllocationEndpoint = `${this.apiRoot}/api/v1/hostels/students/allocation`;

  private readonly hostelsEndpoint = `${this.apiRoot}/api/v1/hostels`;

  constructor(private http: HttpClient) { }

  openApplications(): Observable<any> {
    return this.http.get<any>(`${this.apiRoot}/api/v1/setup/applications?status=open`);
  }

  departments(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiRoot}/api/v1/setup/departments?program_id=${id}`);
  }

  initializeApplication(payload: any): Observable<any> {
    return this.http.post<any>(`${this.apiRoot}/api/v1/applicants`, payload);
  }

  personalDetails(app_no: string, payload: any): Observable<any> {
    return this.http.patch<any>(`${this.apiRoot}/api/v1/applicants/single?applicant_no=${app_no}`, payload);
  }

  makePayment(app_no: string, payload: any): Observable<any> {
    return this.http.patch<any>(`${this.apiRoot}/api/v1/applicants/single?applicant_no=${app_no}`, payload);
  }


  registrationData(): Observable<PreRegistrationDataDTO> {
    return this.http.get<any>(`${this.apiRoot}/api/v1/data/pre-registration-data`).pipe(
      map((response) => this.normalizePreRegistrationResponse(response))
    );
  }

  countries(): Observable<CountryDTO> {
    return this.http.get<any>(`${this.apiRoot}/api/v1/data/countries`).pipe(
      map((response) => this.normalizeCollectionResponse(response))
    );
  }

  states(): Observable<StatesDTO> {
    return this.http.get<any>(`${this.apiRoot}/api/v1/data/countries/NGA/states`).pipe(
      map((response) => this.normalizeCollectionResponse(response))
    );
  }

  lgas(id: number): Observable<LGADTO> {
    return this.http.get<any>(`${this.apiRoot}/api/v1/data/states/${id}/lgas`).pipe(
      map((response) => this.normalizeCollectionResponse(response))
    );
  }

  registrantData(app_no: string): Observable<RegistrantDataDTO> {
    return this.http.get<RegistrantDataDTO>(`${this.apiRoot}/api/v1/applicants/single?applicant_no=${app_no}`);
  }

  studentData(): Observable<StudentSingleResponse> {
    return this.http.get<unknown>(this.studentProfileEndpoint).pipe(
      map((response) => this.normalizeStudentSingleResponse(response))
    );
  }

  updateStudentProfile(payload: StudentProfileUpdatePayload): Observable<unknown> {
    return this.http.patch<unknown>(this.studentProfileUpdateEndpoint, payload);
  }

  getStudentDashboard(): Observable<StudentDashboardResponse> {
    return this.http.get<unknown>(`${this.apiRoot}/api/v1/students/dashboard`).pipe(
      map((response) => this.normalizeStudentDashboardResponse(response))
    );
  }

  getStudentResults(): Observable<StudentResultsResponse> {
    return this.http.get<unknown>(`${this.apiRoot}/api/v1/students/student/my-results`).pipe(
      map((response) => this.normalizeStudentResultsResponse(response))
    );
  }

  getStudentCgpaTrend(): Observable<StudentCgpaTrendResponse> {
    return this.http.get<unknown>(`${this.apiRoot}/api/v1/students/cgpa-trend`).pipe(
      map((response) => this.normalizeStudentCgpaTrendResponse(response))
    );
  }

  getStudentHostelAllocation(): Observable<StudentHostelAllocation> {
    return this.http.get<unknown>(this.studentHostelAllocationEndpoint).pipe(
      map((response) => this.normalizeStudentHostelAllocationResponse(response))
    );
  }

  getHostels(): Observable<StudentHostelListResponse> {
    return this.http.get<unknown>(this.hostelsEndpoint).pipe(
      map((response) => this.normalizeStudentHostelsResponse(response))
    );
  }

  uploadFile(fileData: any): Observable<any> {
    return this.http.post<any>(`${this.apiRoot}/api/v1/uploads`, fileData);
  }

  verifyPayment(ref: { ref_id: string }, options: { silent: boolean } = { silent: false }): Observable<any> {
    return this.http.post<any>(`${this.apiRoot}/api/v1/callbacks/verify-payment-status`, ref, {
      context: new HttpContext().set(SKIP_ERROR_TOAST, options.silent)
    });
  }

  getPaymentRef(refPayload: { application_no: string }): Observable<PaymentRefResponse> {
    return this.http.post<PaymentRefResponse>(`${this.apiRoot}/api/v1/applicants/initiate-payment`, refPayload);
  }

  getAcceptanceFee(): Observable<AcceptanceFee> {
    return this.http.get<unknown>(this.acceptanceFeeEndpoint).pipe(
      map((response) => this.normalizeAcceptanceFeeResponse(response))
    );
  }

  acceptanceFeePayment(refPayload: { application_no: string }): Observable<PaymentRefResponse> {
    return this.http.post<PaymentRefResponse>(`${this.apiRoot}/api/v1/applicants/acceptance-fee-payment`, refPayload);
  }

  getStudentFeePlans(): Observable<StudentFeePlanResponse> {
    return this.http.get<unknown>(this.studentFeesEndpoint).pipe(
      map((response) => this.normalizeStudentFeePlansResponse(response))
    );
  }

  getStudentSchoolFeeStatus(): Observable<StudentSchoolFeeStatus> {
    return this.http.get<unknown>(this.studentFeesEndpoint).pipe(
      map((response) => this.normalizeStudentSchoolFeeStatusResponse(response))
    );
  }

  initiateStudentFeePayment(payload: StudentFeePaymentPayload): Observable<PaymentRefResponse> {
    return this.http.post<PaymentRefResponse>(this.payStudentFeeEndpoint, payload);
  }

  changePassword(payload: PasswordChangePayload): Observable<unknown> {
    return this.http.post<unknown>(this.changePasswordEndpoint, payload);
  }

  getPayments(query: { page: number; pageSize: number; ordering: string | null; search: string | null }): Observable<PaginatedPaymentsResponse> {
    let params = new HttpParams()
      .set('page', String(query.page))
      .set('page_size', String(query.pageSize));
    if (query.ordering) {
      params = params.set('ordering', query.ordering);
    }
    if (query.search) {
      params = params.set('search', query.search);
    }

    return this.http.get<unknown>(`${this.paymentsEndpoint}/users`, { params }).pipe(
      map((response) => this.normalizePaginatedPaymentsResponse(response))
    );
  }

  getPaymentReceipt(refId: string): Observable<HttpResponse<Blob>> {
    return this.http.get(`${this.paymentsEndpoint}/${encodeURIComponent(refId)}/receipt`, {
      observe: 'response',
      responseType: 'blob',
      context: new HttpContext().set(SKIP_ERROR_TOAST, true)
    });
  }

  getTuitionReceipt(sessionId: string | null = null): Observable<HttpResponse<Blob>> {
    const params = sessionId ? new HttpParams().set('session', sessionId) : new HttpParams();

    return this.http.get(this.tuitionReceiptEndpoint, {
      params,
      observe: 'response',
      responseType: 'blob',
      context: new HttpContext().set(SKIP_ERROR_TOAST, true)
    });
  }

  verifyPaymentReceipt(refId: string): Observable<PaymentReceiptVerification> {
    return this.http.get<unknown>(`${this.paymentsEndpoint}/${encodeURIComponent(refId)}/verify`, {
      context: new HttpContext().set(SKIP_ERROR_TOAST, true)
    }).pipe(
      map((response) => this.normalizePaymentReceiptVerification(response, refId))
    );
  }

  submitApplication(payload: { applicant_no: string }): Observable<any> {
    return this.http.post<any>(`${this.apiRoot}/api/v1/applicants/submit-application`, payload);
  }

  getAvailableCourses(): Observable<AvailableCoursesResponse> {
    return this.http.get<AvailableCoursesResponse>(`${this.apiRoot}/api/v1/students/register-courses`);
  }

  getCurrentCourses(): Observable<RegisteredCoursesResponse> {
    return this.http.get<RegisteredCoursesResponse>(`${this.apiRoot}/api/v1/students/current-courses`);
  }

  registerCourses(payload: RegisterCoursesPayload): Observable<any> {
    return this.http.post<any>(`${this.apiRoot}/api/v1/students/register-courses`, payload);
  }

  submitProfileDocuments(payload: {
    documents: {
      recommendation_letter_1: any;
      recommendation_letter_2: any;
      testimonial: any;
    };
  }): Observable<any> {
    return this.http.post<any>(`${this.apiRoot}/api/v1/students/profile/recommendation-letter`, payload);
  }

  private normalizeCollectionResponse(response: any): { data: any[] } {
    if (Array.isArray(response)) {
      return { data: response };
    }
    if (Array.isArray(response?.data)) {
      return { data: response.data };
    }
    if (Array.isArray(response?.results)) {
      return { data: response.results };
    }
    return { data: [] };
  }

  private normalizePreRegistrationResponse(response: any): PreRegistrationDataDTO {
    const raw = response?.data ?? response ?? {};
    return {
      titles: Array.isArray(raw.titles) ? raw.titles : [],
      marital_statuses: Array.isArray(raw.marital_statuses) ? raw.marital_statuses : [],
      id_types: Array.isArray(raw.id_types) ? raw.id_types : [],
      certificate_types: Array.isArray(raw.certificate_types) ? raw.certificate_types : [],
      subject_grades: Array.isArray(raw.subject_grades) ? raw.subject_grades : [],
      relationship_types: Array.isArray(raw.relationship_types) ? raw.relationship_types : [],
      gender: Array.isArray(raw.gender) ? raw.gender : [],
      occupations: Array.isArray(raw.occupations) ? raw.occupations : []
    };
  }

  private normalizeRegistrantResponse(response: unknown): RegistrantDataDTO {
    const registrant = this.extractRegistrantRecord(response);
    return { data: registrant ? registrant as unknown as RegistrantDataDTO['data'] : undefined };
  }

  private normalizeStudentSingleResponse(response: unknown): StudentSingleResponse {
    const record = this.extractRegistrantRecord(response);
    return { data: record as unknown as StudentSingleResponse['data'] };
  }

  private normalizeStudentDashboardResponse(response: unknown): StudentDashboardResponse {
    const rawResponse = this.getNestedRecord(response, 'data') ?? this.toRecord(response);
    return {
      fee_info: {
        total_paid: this.readNumberFromUnknown(rawResponse['fee_info'], 'total_paid'),
        total_due: this.readNumberFromUnknown(rawResponse['fee_info'], 'total_due'),
        number_of_payments: this.readNumberFromUnknown(rawResponse['fee_info'], 'number_of_payments')
      },
      courses_info: {
        registered_courses: this.readNumberFromUnknown(rawResponse['courses_info'], 'registered_courses'),
        units: this.readNumberFromUnknown(rawResponse['courses_info'], 'units'),
        failed_courses: this.readNumberFromUnknown(rawResponse['courses_info'], 'failed_courses')
      },
      cgpa: this.readNumber(rawResponse, 'cgpa'),
      previous_cgpa: this.readNumber(rawResponse, 'previous_cgpa'),
      current_level: this.readString(rawResponse, 'current_level'),
      current_semester: this.readString(rawResponse, 'current_semester'),
      academic_year: this.readString(rawResponse, 'academic_year'),
      department: this.readString(rawResponse, 'department'),
      recent_announcements: Array.isArray(rawResponse['recent_announcements'])
        ? rawResponse['recent_announcements'] as StudentDashboardResponse['recent_announcements']
        : [],
      full_name: this.readString(rawResponse, 'full_name'),
      matriculation_number: this.readString(rawResponse, 'matriculation_number')
    };
  }

  private normalizeStudentResultsResponse(response: unknown): StudentResultsResponse {
    const rawResponse = this.getNestedRecord(response, 'data') ?? this.toRecord(response);
    const results = Array.isArray(rawResponse['results']) ? rawResponse['results'] : [];

    return {
      student_name: this.readString(rawResponse, 'student_name'),
      matric_no: this.readString(rawResponse, 'matric_no'),
      program: this.readNullableString(rawResponse, 'program'),
      level: this.readString(rawResponse, 'level'),
      total_student: this.readNumber(rawResponse, 'total_student'),
      semester: this.readString(rawResponse, 'semester'),
      session: this.readString(rawResponse, 'session'),
      semester_gpa: this.readNullableNumber(rawResponse, 'semester_gpa'),
      results: results.map((item) => {
        const row = this.toRecord(item);
        return {
          id: this.readNumber(row, 'id'),
          test_score: this.readNullableNumber(row, 'test_score'),
          exam_score: this.readNullableNumber(row, 'exam_score'),
          grade: this.readNullableString(row, 'grade'),
          course_name: this.readString(row, 'course_name'),
          course_code: this.readString(row, 'course_code')
        };
      })
    };
  }

  private normalizeStudentCgpaTrendResponse(response: unknown): StudentCgpaTrendResponse {
    const rawResponse = this.getNestedRecord(response, 'data') ?? this.toRecord(response);
    const trendSource = Array.isArray(rawResponse['trend']) ? rawResponse['trend'] : [];

    return {
      best_cgpa: this.readNumber(rawResponse, 'best_cgpa'),
      worst_cgpa: this.readNumber(rawResponse, 'worst_cgpa'),
      current_cgpa: this.readNumber(rawResponse, 'current_cgpa'),
      semester_completed: this.readNumber(rawResponse, 'semester_completed'),
      trend: trendSource.map((item) => {
        const row = this.toRecord(item);
        return {
          session: this.readString(row, 'session'),
          semester: this.readString(row, 'semester'),
          cgpa: this.readNumber(row, 'cgpa')
        };
      })
    };
  }

  private extractRegistrantRecord(response: unknown): Record<string, unknown> | null {
    let current = this.toRecord(response);
    for (let step = 0; step < 4; step += 1) {
      if (this.looksLikeRegistrant(current)) {
        return current;
      }
      const studentValue = current['student'];
      if (this.isRecord(studentValue)) {
        current = studentValue;
        continue;
      }
      const dataValue = current['data'];
      if (this.isRecord(dataValue)) {
        current = dataValue;
        continue;
      }
      break;
    }
    return null;
  }

  private looksLikeRegistrant(value: Record<string, unknown>): boolean {
    return (
      typeof value['application_no'] === 'string'
      || typeof value['matriculation_no'] === 'string'
      || typeof value['matriculation_number'] === 'string'
      || typeof value['first_name'] === 'string'
      || typeof value['last_name'] === 'string'
      || typeof value['id'] === 'number'
    );
  }

  private normalizePaginatedPaymentsResponse(response: unknown): PaginatedPaymentsResponse {
    const responseArray = Array.isArray(response) ? response : null;
    const rawResponse = this.getNestedRecord(response, 'data') ?? this.toRecord(response);
    let resultsSource: unknown[] = responseArray ?? [];
    if (!responseArray) {
      if (Array.isArray(rawResponse['results'])) {
        resultsSource = rawResponse['results'];
      } else if (Array.isArray(rawResponse['data'])) {
        resultsSource = rawResponse['data'];
      } else if (Array.isArray(rawResponse['payments'])) {
        resultsSource = rawResponse['payments'];
      }
    }
    const primaryCount = this.readNumber(rawResponse, 'count');
    const fallbackCount = this.readNumber(rawResponse, 'total');
    let count = resultsSource.length;
    if (primaryCount > 0) {
      count = primaryCount;
    } else if (fallbackCount > 0) {
      count = fallbackCount;
    }
    const next = this.readNullableString(rawResponse, 'next') ?? this.readNullableString(rawResponse, 'next_page_url');
    const previous = this.readNullableString(rawResponse, 'previous') ?? this.readNullableString(rawResponse, 'prev_page_url');

    return {
      count,
      next,
      previous,
      results: resultsSource.map((item) => this.normalizePaymentItem(item))
    };
  }

  private normalizePaymentItem(response: unknown): PaymentHistoryItem {
    const rawResponse = this.toRecord(response);
    return {
      ref_id: this.readString(rawResponse, 'ref_id'),
      payment_type: this.readString(rawResponse, 'payment_type'),
      amount: this.readNumber(rawResponse, 'amount'),
      amount_paid: this.readNullableNumber(rawResponse, 'amount_paid'),
      status: this.readString(rawResponse, 'status'),
      summary: this.readString(rawResponse, 'summary'),
      created_at: this.readString(rawResponse, 'created_at'),
      applicant_no: this.readString(rawResponse, 'applicant_no'),
      applicant_name: this.readString(rawResponse, 'applicant_name')
    };
  }

  private normalizePaymentReceiptVerification(response: unknown, refId: string): PaymentReceiptVerification {
    const rawResponse = this.getNestedRecord(response, 'data') ?? this.toRecord(response);
    return {
      is_valid: rawResponse['is_valid'] === true,
      status: this.readString(rawResponse, 'status'),
      message: this.readString(rawResponse, 'message'),
      receipt_no: this.readNullableString(rawResponse, 'receipt_no'),
      reference_no: this.readNullableString(rawResponse, 'reference_no') ?? refId,
      payment_type: this.readNullableString(rawResponse, 'payment_type'),
      amount: this.parseNumericValue(rawResponse['amount']),
      amount_paid: this.parseNumericValue(rawResponse['amount_paid']),
      paid_by: this.readNullableString(rawResponse, 'paid_by'),
      application_no: this.readNullableString(rawResponse, 'application_no'),
      passport_photo: this.resolvePaymentReceiptPassportPhoto(rawResponse),
      session: this.readNullableString(rawResponse, 'session'),
      issued_at: this.readNullableString(rawResponse, 'issued_at'),
      verified_at: this.readNullableString(rawResponse, 'verified_at')
    };
  }

  private resolvePaymentReceiptPassportPhoto(response: Record<string, unknown>): string | null {
    const candidates: unknown[] = [
      response['image'],
      response['passport'],
      response['passport_photo'],
      this.toRecord(response['student'])['image'],
      this.toRecord(response['applicant'])['image'],
      this.toRecord(response['user'])['image']
    ];

    for (const candidate of candidates) {
      const candidateRecord = this.toRecord(candidate);
      const fileUrl = candidateRecord['file_url'] ?? candidateRecord['url'] ?? candidate;
      if (typeof fileUrl === 'string' && fileUrl.trim().length > 0) {
        return fileUrl.trim();
      }
    }

    return null;
  }

  private normalizeAcceptanceFeeResponse(response: unknown): AcceptanceFee {
    const rawResponse = this.selectAcceptanceFeeRecord(response);
    return {
      amount: this.readFirstNumericValue(
        rawResponse['amount'],
        rawResponse['acceptance_fee'],
        rawResponse['acceptance_fee_amount'],
        rawResponse['fee'],
        rawResponse['value']
      ),
      service_charge: this.readFirstNumericValue(
        rawResponse['service_charge'],
        rawResponse['processing_fee'],
        rawResponse['processing_fee_amount'],
        rawResponse['convenience_fee']
      ),
      total_amount_payable: this.readFirstNumericValue(
        rawResponse['total_amount_payable'],
        rawResponse['total_amount'],
        rawResponse['total']
      ),
      currency: this.readFirstDisplayValue(rawResponse['currency'], PAYMENT_PAGE_CONFIG.currencyCode),
      label: this.readFirstDisplayValue(rawResponse['label'], rawResponse['name'], rawResponse['title'])
    };
  }

  private selectAcceptanceFeeRecord(response: unknown): Record<string, unknown> {
    if (typeof response === 'number' || typeof response === 'string') {
      return { amount: response };
    }

    let current = this.toRecord(response);
    for (let step = 0; step < 4; step += 1) {
      if (this.looksLikeAcceptanceFee(current)) {
        return current;
      }

      const nestedList = Array.isArray(current['data'])
        ? current['data']
        : Array.isArray(current['results'])
          ? current['results']
          : null;
      if (nestedList) {
        const match = nestedList.find((entry) => this.looksLikeAcceptanceFee(this.toRecord(entry)));
        return this.toRecord(match ?? nestedList[0]);
      }

      const nestedRecord = this.getNestedRecord(current, 'data')
        ?? this.getNestedRecord(current, 'acceptance_fee');
      if (!nestedRecord) {
        break;
      }
      current = nestedRecord;
    }

    return current;
  }

  private looksLikeAcceptanceFee(value: Record<string, unknown>): boolean {
    return (
      this.parseNumericValue(value['amount']) !== null
      || this.parseNumericValue(value['acceptance_fee']) !== null
      || this.parseNumericValue(value['acceptance_fee_amount']) !== null
      || this.parseNumericValue(value['fee']) !== null
    );
  }

  private normalizeStudentFeePlansResponse(response: unknown): StudentFeePlanResponse {
    const rawResponse = this.toRecord(response);
    const source = Array.isArray(rawResponse['data'])
      ? rawResponse['data']
      : Array.isArray(response)
        ? response
        : [];

    return {
      data: source.map((plan) => this.normalizeStudentFeePlan(plan))
    };
  }

  private normalizeStudentFeePlan(response: unknown): StudentFeePlan {
    const rawResponse = this.toRecord(response);
    return {
      id: this.readNumber(rawResponse, 'id'),
      deleted_at: this.readNullableString(rawResponse, 'deleted_at'),
      created_at: this.readString(rawResponse, 'created_at'),
      updated_at: this.readString(rawResponse, 'updated_at'),
      display_order: this.readNumber(rawResponse, 'display_order'),
      label: this.readString(rawResponse, 'label'),
      name: this.readString(rawResponse, 'name'),
      amount: this.readNumber(rawResponse, 'amount'),
      allow_partial_payment: this.readBoolean(rawResponse, 'allow_partial_payment'),
      part_payment_config: this.readStudentFeePartPaymentConfig(rawResponse, 'part_payment_config'),
      created_by: this.readNullableNumber(rawResponse, 'created_by'),
      updated_by: this.readNullableNumber(rawResponse, 'updated_by'),
      deleted_by: this.readNullableNumber(rawResponse, 'deleted_by'),
      department: this.readNumber(rawResponse, 'department'),
      level: this.readNumber(rawResponse, 'level'),
      payment_status: this.isRecord(rawResponse['payment_status'])
        ? this.readStudentSchoolFeePaymentStatus(rawResponse, 'payment_status')
        : null,
    };
  }

  private normalizeStudentSchoolFeeStatusResponse(response: unknown): StudentSchoolFeeStatus {
    const rawResponse = this.selectStudentSchoolFeeRecord(response);
    return {
      ...this.normalizeStudentFeePlan(rawResponse),
      payment_status: this.readStudentSchoolFeePaymentStatus(rawResponse, 'payment_status')
    };
  }

  private selectStudentSchoolFeeRecord(response: unknown): Record<string, unknown> {
    const rawResponse = this.toRecord(response);
    const source = Array.isArray(rawResponse['data'])
      ? rawResponse['data']
      : Array.isArray(response)
        ? response
        : [];

    const normalizedPlans = source.map((plan) => this.normalizeStudentFeePlan(plan));
    const selectedPlan = selectStudentFeePlan(normalizedPlans);
    if (!selectedPlan) {
      return this.getNestedRecord(response, 'data') ?? rawResponse;
    }

    const selectedRecord = source.find((entry) => {
      const normalizedEntry = this.normalizeStudentFeePlan(entry);
      return normalizedEntry.id === selectedPlan.id;
    });
    return this.toRecord(selectedRecord);
  }

  private getNestedRecord(source: unknown, key: string): Record<string, unknown> | null {
    const record = this.toRecord(source);
    const nestedValue = record[key];
    if (this.isRecord(nestedValue)) {
      return nestedValue;
    }
    return null;
  }

  private toRecord(value: unknown): Record<string, unknown> {
    if (this.isRecord(value)) {
      return value;
    }
    return {};
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
  }

  private readString(source: Record<string, unknown>, key: string): string {
    const value = source[key];
    return typeof value === 'string' ? value : '';
  }

  private readNullableString(source: Record<string, unknown>, key: string): string | null {
    const value = source[key];
    return typeof value === 'string' && value.trim().length > 0 ? value : null;
  }

  private readNumber(source: Record<string, unknown>, key: string): number {
    const value = source[key];
    return typeof value === 'number' && Number.isFinite(value) ? value : 0;
  }

  private readNumberFromUnknown(source: unknown, key: string): number {
    return this.readNumber(this.toRecord(source), key);
  }

  private readNullableNumber(source: Record<string, unknown>, key: string): number | null {
    const value = source[key];
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
  }

  private parseNumericValue(value: unknown): number | null {
    if (typeof value === 'number') {
      return Number.isFinite(value) ? value : null;
    }
    if (typeof value !== 'string') {
      return null;
    }

    const normalized = value.replace(/[^0-9.-]/g, '');
    if (!normalized || normalized === '-' || normalized === '.') {
      return null;
    }
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : null;
  }

  private readFirstNumericValue(...candidates: unknown[]): number | null {
    for (const candidate of candidates) {
      const parsed = this.parseNumericValue(candidate);
      if (parsed !== null) {
        return parsed;
      }
    }
    return null;
  }

  private readBoolean(source: Record<string, unknown>, key: string): boolean {
    return source[key] === true;
  }

  private readStudentFeePartPaymentConfig(
    source: Record<string, unknown>,
    key: string
  ): StudentFeePartPaymentConfig {
    const value = source[key];
    if (!this.isRecord(value)) {
      return {};
    }

    return Object.entries(value).reduce<StudentFeePartPaymentConfig>((accumulator, [configKey, configValue]) => {
      if (!Array.isArray(configValue) || configValue.length < 2) {
        return accumulator;
      }

      const [amount, mode] = configValue;
      if (typeof amount !== 'number' || !Number.isFinite(amount) || typeof mode !== 'string') {
        return accumulator;
      }

      accumulator[configKey] = [amount, mode] satisfies StudentFeePartPaymentEntry;
      return accumulator;
    }, {});
  }

  private readStudentSchoolFeePaymentStatus(
    source: Record<string, unknown>,
    key: string
  ): StudentSchoolFeePaymentStatus {
    const value = source[key];
    if (!this.isRecord(value)) {
      return {
        total_paid: 0,
        total_due: 0,
        number_of_payments: 0,
        status: ''
      };
    }

    return {
      total_paid: this.readNumber(value, 'total_paid'),
      total_due: this.readNumber(value, 'total_due'),
      number_of_payments: this.readNumber(value, 'number_of_payments'),
      status: this.readString(value, 'status')
    };
  }

  private normalizeStudentHostelAllocationResponse(response: unknown): StudentHostelAllocation {
    const rawResponse = this.getNestedRecord(response, 'data') ?? this.toRecord(response);
    const hostelRecord = this.getNestedRecord(rawResponse, 'hostel');
    const blockRecord = this.getNestedRecord(rawResponse, 'block');
    const roomRecord = this.getNestedRecord(rawResponse, 'room');
    const bedRecord = this.getNestedRecord(rawResponse, 'bed');

    return {
      hostelName: this.readFirstDisplayValue(
        rawResponse['hostel_name'],
        rawResponse['hostel'],
        rawResponse['hostel_label'],
        hostelRecord?.['name'],
        hostelRecord?.['hostel_name']
      ),
      block: this.readFirstDisplayValue(
        rawResponse['block'],
        rawResponse['block_name'],
        rawResponse['hostel_block'],
        blockRecord?.['name'],
        roomRecord?.['block'],
        roomRecord?.['block_name']
      ),
      roomNumber: this.readFirstDisplayValue(
        rawResponse['room_number'],
        rawResponse['room_no'],
        rawResponse['room'],
        roomRecord?.['number'],
        roomRecord?.['room_number'],
        roomRecord?.['name']
      ),
      floor: this.readFirstDisplayValue(
        rawResponse['floor'],
        rawResponse['floor_name'],
        roomRecord?.['floor'],
        roomRecord?.['floor_name']
      ),
      roomType: this.readFirstDisplayValue(
        rawResponse['room_type'],
        rawResponse['type'],
        roomRecord?.['room_type'],
        roomRecord?.['type']
      ),
      bed: this.readFirstDisplayValue(
        rawResponse['bed'],
        rawResponse['bed_number'],
        rawResponse['student_bed'],
        bedRecord?.['name'],
        bedRecord?.['bed_number'],
        roomRecord?.['bed'],
        roomRecord?.['bed_number']
      )
    };
  }

  private normalizeStudentHostelsResponse(response: unknown): StudentHostelListResponse {
    const rawResponse = this.toRecord(response);
    const source = Array.isArray(rawResponse['results'])
      ? rawResponse['results']
      : Array.isArray(rawResponse['data'])
        ? rawResponse['data']
        : Array.isArray(response)
          ? response
          : [];

    return {
      count: this.readNumber(rawResponse, 'count') || source.length,
      next: this.readNullableString(rawResponse, 'next'),
      previous: this.readNullableString(rawResponse, 'previous'),
      results: source.map((entry) => this.normalizeStudentHostelOption(entry))
    };
  }

  private normalizeStudentHostelOption(source: unknown): StudentHostelOption {
    const rawSource = this.toRecord(source);
    const rooms = this.readStudentHostelRoomOptions(rawSource);
    const roomCount = this.readNumber(rawSource, 'number_of_rooms') || rooms.length;

    return {
      id: this.readFirstDisplayValue(rawSource['id'], rawSource['slug'], rawSource['name']),
      name: this.readFirstDisplayValue(rawSource['name'], rawSource['hostel_name']),
      roomCount,
      rooms
    };
  }

  private readStudentHostelRoomOptions(source: Record<string, unknown>): StudentHostelRoomOption[] {
    const possibleKeys = ['rooms', 'available_rooms', 'room_numbers'];

    for (const key of possibleKeys) {
      const value = source[key];
      if (!Array.isArray(value)) {
        continue;
      }

      return value
        .map((entry) => this.normalizeStudentHostelRoomOption(entry))
        .filter((entry) => entry !== null);
    }

    return [];
  }

  private normalizeStudentHostelRoomOption(source: unknown): StudentHostelRoomOption | null {
    if (typeof source === 'string' && source.trim().length > 0) {
      return {
        value: source.trim(),
        label: source.trim()
      };
    }

    if (typeof source === 'number' && Number.isFinite(source)) {
      const value = String(source);
      return {
        value,
        label: value
      };
    }

    const rawSource = this.toRecord(source);
    const value = this.readFirstDisplayValue(
      rawSource['room_number'],
      rawSource['number'],
      rawSource['name'],
      rawSource['label'],
      rawSource['id']
    );

    if (!value) {
      return null;
    }

    const label = this.readFirstDisplayValue(
      rawSource['label'],
      rawSource['room_number'],
      rawSource['number'],
      rawSource['name']
    ) || value;

    return {
      value,
      label
    };
  }

  private readFirstDisplayValue(...candidates: unknown[]): string {
    for (const candidate of candidates) {
      if (typeof candidate === 'string' && candidate.trim().length > 0) {
        return candidate.trim();
      }
      if (typeof candidate === 'number' && Number.isFinite(candidate)) {
        return String(candidate);
      }
    }
    return '';
  }
}
