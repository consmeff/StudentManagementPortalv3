import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { firstValueFrom } from 'rxjs';
import { TraceabilityModule } from '../../../shared/traceability.module';
import { ApplicationService } from '../../../services/application.service';
import { Datum, Department, DepartmentsDTO, OpenApplicationDTO } from '../../../data/application/admission.dto';
import {
  DEFAULT_APPLICATION_FEE_AMOUNTS,
  buildApplicationGuidelineContent,
} from '../../../data/dashboard/application-guideline.data';
import { AuthSessionStore } from '../../../store/auth-session.store';
import { ApplicationGuidelineModalComponent } from '../application-guideline-modal/application-guideline-modal.component';
import { PaymentWorkflowService } from '../../../services/payment-workflow.service';
import { RegistrantData } from '../../../data/application/registrantdatadto';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { StatusTone } from '../../../shared/components/status-indicator/status-indicator.component';
import { ApplicationStatusDefinition, ApplicationStatusKey } from '../../../constants/application-status.types';
import { getApplicationStatusDefinition, normalizeApplicationStatusKey } from '../../../constants/application-status.utils';
import { formatStructuredName } from '../../../utility/name-format';
import {
  APPROVAL_STATUS_MESSAGES,
  ACTION_LABELS,
  HERO_CONTENT,
  ROUTES,
  SHORTLISTED_EXAM_INFO,
  STATUS_MATCHERS,
  STEP_CONTENT,
  UI_COPY,
} from '../../../constants/dashboard/pending-payment-flow.constants';
import { ExamDetailRow } from '../../../constants/dashboard/pending-payment-flow.types';

type StepStatus = 'completed' | 'active' | 'inactive';

interface ApplicationStep {
  index: number;
  title: string;
  description: string;
  status: StepStatus;
  actionLabel?: string;
}

interface CompletedApplicationDetails {
  applicationNo: string;
  preferredprogram: string;
  preferredCourse: string;
  applicationDate: string;
}

interface programSelectionOption {
  applicationId: number;
  levelName: string;
  programName: string;
  sessionName: string;
  departments: Department[];
}

type ApprovalStatusTone = 'info' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'app-pending-payment-flow',
  standalone: true,
  imports: [CommonModule, TraceabilityModule, ApplicationGuidelineModalComponent, ButtonComponent],
  templateUrl: './pending-payment-flow.component.html',
  styleUrl: './pending-payment-flow.component.scss',
  providers: [MessageService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PendingPaymentFlowComponent implements OnInit {
  private readonly appService = inject(ApplicationService);

  private readonly messageService = inject(MessageService);

  private readonly router = inject(Router);

  private readonly authSessionStore = inject(AuthSessionStore);

  private readonly paymentWorkflow = inject(PaymentWorkflowService);

  readonly guidelineContent = signal(buildApplicationGuidelineContent(DEFAULT_APPLICATION_FEE_AMOUNTS)).asReadonly();

  readonly actionLabels = ACTION_LABELS;

  readonly loadingApplications = signal(false);

  readonly initializingApplication = signal(false);

  readonly loadingError = signal('');

  readonly applicationOptions = signal<Datum[]>([]);

  readonly programSelectionOptions = signal<programSelectionOption[]>([]);

  readonly selectedApplicationId = signal<number | null>(null);

  readonly selectedDepartmentId = signal<number | null>(null);

  readonly showprogramDialog = signal(false);

  readonly showGuidelineDialog = signal(false);

  readonly guidelinesAccepted = signal(false);

  readonly dashboardName = signal('');

  readonly dashboardPaymentStatus = signal('');

  readonly registrantData = signal<RegistrantData | null>(null);

  readonly completedApplication = signal<CompletedApplicationDetails | null>(null);

  readonly applicantPhotoUrl = signal('');

  readonly isApplicationCompleted = signal(false);

  readonly isPaymentPending = signal(true);

  readonly progressPercent = signal(20);

  readonly heroTitle = signal<string>(HERO_CONTENT.pending.title);

  readonly heroDescription = signal<string>(HERO_CONTENT.pending.description);

  readonly primaryActionLabel = signal<string>(HERO_CONTENT.pending.actionLabel);

  readonly applicationSteps = signal<ApplicationStep[]>([]);

  readonly approvalMessageTitle = signal('');

  readonly approvalMessageDetail = signal('');

  readonly approvalMessageTone = signal<ApprovalStatusTone>('info');

  readonly approvalStatusLabel = signal('');

  readonly approvalStatusTooltip = signal('');

  readonly approvalStatusIndicatorTone = signal<StatusTone>('neutral');

  readonly activeApprovalStatusKey = signal<ApplicationStatusKey>('unknown');

  readonly examInfoTitle = SHORTLISTED_EXAM_INFO.title;

  readonly shortlistedExamDetails = computed<ExamDetailRow[]>(() => {
    if (this.activeApprovalStatusKey() !== 'shortlisted') {
      return [];
    }
    const registrant = this.registrantData();
    const { labels, examType } = SHORTLISTED_EXAM_INFO;
    return [
      { label: labels.examType, value: examType },
      { label: labels.examNumber, value: this.examValueOrPending(registrant?.application_no) },
      { label: labels.date, value: this.examValueOrPending(this.formatDisplayDate(registrant?.exam_date ?? undefined)) },
      { label: labels.time, value: this.examValueOrPending(registrant?.exam_time) },
      { label: labels.venue, value: this.examValueOrPending(registrant?.exam_venue) },
    ];
  });

  ngOnInit(): void {
    this.dashboardName.set(this.authSessionStore.name() || UI_COPY.defaultApplicantName);
    this.dashboardPaymentStatus.set(
      this.authSessionStore.paymentStatus() || UI_COPY.defaultPaymentStatus
    );
    this.recomputeDashboardState();
    void this.loadRegistrantSnapshot();
  }

  onPrimaryAction(): void {
    if (this.isApplicationCompleted()) {
      this.viewApplicationSummary();
      return;
    }
    if (this.isPaymentPending()) {
      this.continueFlow();
      return;
    }
    this.navigateToRelevantFormStep();
  }

  onStepAction(step: ApplicationStep): void {
    if (!step.actionLabel) {
      return;
    }
    if (step.index === 2) {
      this.continueFlow();
      return;
    }
    if (step.index === 4) {
      this.navigateToFormStep(4);
      return;
    }
    this.navigateToRelevantFormStep();
  }

  viewApplicationSummary(): void {
    this.router.navigateByUrl('/pages/summarypage');
  }

  editApplicationDetails(): void {
    this.navigateToFormStep(1);
  }

  async continueFlow(): Promise<void> {
    if (!this.isPaymentPending()) {
      this.router.navigateByUrl(ROUTES.admissionForm);
      return;
    }

    await this.loadOpenApplications();
    if (this.applicationOptions().length > 0) {
      this.showprogramDialog.set(true);
    }
  }

  async loadOpenApplications(): Promise<void> {
    this.loadingApplications.set(true);
    this.loadingError.set('');
    try {
      const response = (await firstValueFrom(this.appService.openApplications())) as OpenApplicationDTO;
      const options = response?.data ?? [];
      this.applicationOptions.set(options);
      this.programSelectionOptions.set(await this.buildprogramSelectionOptions(options));
      this.selectedApplicationId.set(null);
      this.selectedDepartmentId.set(null);

      if (this.programSelectionOptions().length === 0) {
        this.loadingError.set(UI_COPY.noOpenApplications);
      }
    } catch {
      this.loadingError.set(UI_COPY.loadApplicationsError);
      this.messageService.add({
        severity: 'error',
        summary: 'Applications',
        detail: 'Failed to load open applications.',
      });
    } finally {
      this.loadingApplications.set(false);
    }
  }

  selectDepartment(applicationId: number, departmentId: number): void {
    this.selectedApplicationId.set(applicationId);
    this.selectedDepartmentId.set(departmentId);
  }

  async proceedFromprogram(): Promise<void> {
    if (!this.selectedApplicationId() || !this.selectedDepartmentId()) {
      return;
    }
    this.showprogramDialog.set(false);
    this.guidelinesAccepted.set(true);
    this.showGuidelineDialog.set(true);
  }

  async proceedToPayment(): Promise<void> {
    if (!this.selectedApplicationId() || !this.selectedDepartmentId()) {
      this.messageService.add({
        severity: 'warn',
        summary: 'program',
        detail: UI_COPY.selectprogramError,
      });
      return;
    }

    this.initializingApplication.set(true);
    try {
      const initResp = await firstValueFrom(
        this.appService.initializeApplication({
          application_id: this.selectedApplicationId(),
          department_id: this.selectedDepartmentId(),
        })
      );
      const applicationNo = initResp?.data?.application_no ?? '';

      if (!applicationNo) {
        this.messageService.add({
          severity: 'error',
          summary: 'Application',
          detail: UI_COPY.missingApplicationNoError,
        });
        return;
      }

      this.authSessionStore.setApplicationNo(applicationNo);
      // this.dashboardPaymentStatus.set('Pending');
      this.recomputeDashboardState();
      this.showGuidelineDialog.set(false);
      await this.paymentWorkflow.startForApplication(applicationNo, {
        onProcessingChange: (state) => this.initializingApplication.set(state),
        onVerifyingChange: (state) => this.initializingApplication.set(state),
        onSuccess: (title, message) => this.messageService.add({ severity: 'success', summary: title, detail: message }),
        onError: (title, message) => this.messageService.add({ severity: 'error', summary: title, detail: message }),
        onWarning: (title, message) => this.messageService.add({ severity: 'warn', summary: title, detail: message }),
      });
      await this.loadRegistrantSnapshot();
    } catch {
    } finally {
      this.initializingApplication.set(false);
    }
  }

  private async loadRegistrantSnapshot(): Promise<void> {
    const appNo = this.authSessionStore.applicationNo() || '';
    if (!appNo) {
      return;
    }

    try {
      const response = await firstValueFrom(this.appService.registrantData(appNo));
      const data = response?.data ?? null;
      this.registrantData.set(data);
      this.authSessionStore.syncRegistrantSession(data);

      if (data?.payment_status) {
        const incomingStatus = data.payment_status;
        const currentStatus = this.getEffectivePaymentStatus();
        const shouldApplyIncomingStatus = !this.isPaymentCompletedValue(currentStatus)
          || this.isPaymentCompletedValue(incomingStatus);

        if (shouldApplyIncomingStatus) {
          this.dashboardPaymentStatus.set(incomingStatus);
        }
      }
      if (data?.first_name || data?.last_name) {
        const composedName = formatStructuredName({
          firstName: data.first_name,
          lastName: data.last_name,
          middleName: data.other_names
        });
        if (composedName) {
          this.dashboardName.set(composedName);
        }
      }
    } catch {
      // Keep dashboard responsive even when snapshot endpoint fails.
    } finally {
      this.recomputeDashboardState();
    }
  }

  private isPaymentCompleted(): boolean {
    const registrant = this.registrantData();
    return this.isPaymentCompletedValue(this.getEffectivePaymentStatus())
      || this.isPaymentCompletedValue(registrant?.payment_status ?? '')
      || this.hasProgressedPastApplicationFee(registrant);
  }

  private hasProgressedPastApplicationFee(data: RegistrantData | null): boolean {
    if (!data) {
      return false;
    }

    const approvalStatusKey = normalizeApplicationStatusKey(data.approval_status);
    if ((STATUS_MATCHERS.applicationFeeSettled as readonly string[]).includes(approvalStatusKey)) {
      return true;
    }

    return this.computeIsPersonalSectionCompleted(data)
      || this.computeIsKinSectionCompleted(data)
      || this.computeIsAcademicSectionCompleted(data)
      || this.computeAreDocumentsUploaded(data);
  }

  private hasValue(value: unknown): boolean {
    return typeof value === 'string' ? value.trim().length > 0 : !!value;
  }

  onprogramDialogVisibilityChange(visible: boolean): void {
    this.showprogramDialog.set(visible);
    if (!visible) {
      this.selectedApplicationId.set(null);
      this.selectedDepartmentId.set(null);
    }
  }

  onGuidelineDialogVisibilityChange(visible: boolean): void {
    this.showGuidelineDialog.set(visible);
  }

  onGuidelineAcceptedChange(accepted: boolean): void {
    this.guidelinesAccepted.set(accepted);
  }

  private getEffectivePaymentStatus(): string {
    return this.authSessionStore.paymentStatus();
  }

  private isPaymentCompletedValue(status: string): boolean {
    const normalized = (status || '').toLowerCase().trim();
    if (!normalized) {
      return false;
    }

    if (STATUS_MATCHERS.paymentNegativeKeywords.some((keyword) => normalized.includes(keyword))) {
      return false;
    }

    return STATUS_MATCHERS.paymentPositiveKeywords.some((keyword) => normalized.includes(keyword));
  }

  private computeIsFormSectionCompleted(data: RegistrantData | null): boolean {
    if (!data) {
      return false;
    }

    const personalComplete = this.hasValue(data.marital_status)
      && this.hasValue(data.gender)
      && this.hasValue(data.dob)
      && this.hasValue(data.nationality)
      && this.hasValue(data.state_of_origin)
      && this.hasValue(data.lga);

    const kinComplete = !!data.primary_parent_or_guardian
      && this.hasValue(data.primary_parent_or_guardian.first_name)
      && this.hasValue(data.primary_parent_or_guardian.last_name)
      && this.hasValue(data.primary_parent_or_guardian.phone_number);

    const academicComplete = Array.isArray(data.academic_history) && data.academic_history.length > 0;

    return personalComplete && kinComplete && academicComplete;
  }

  private computeIsPersonalSectionCompleted(data: RegistrantData | null): boolean {
    if (!data) {
      return false;
    }

    return this.hasValue(data.marital_status)
      && this.hasValue(data.gender)
      && this.hasValue(data.dob)
      && this.hasValue(data.nationality)
      && this.hasValue(data.state_of_origin)
      && this.hasValue(data.lga);
  }

  private computeIsKinSectionCompleted(data: RegistrantData | null): boolean {
    if (!data?.primary_parent_or_guardian) {
      return false;
    }

    return this.hasValue(data.primary_parent_or_guardian.first_name)
      && this.hasValue(data.primary_parent_or_guardian.last_name)
      && this.hasValue(data.primary_parent_or_guardian.phone_number);
  }

  private computeIsAcademicSectionCompleted(data: RegistrantData | null): boolean {
    return Array.isArray(data?.academic_history) && data.academic_history.length > 0;
  }

  private computeAreDocumentsUploaded(data: RegistrantData | null): boolean {
    if (!data) {
      return false;
    }

    return !!data.passport_photo?.file_url
      && !!data.certificate_of_birth?.file_url
      && !!data.o_level_result?.length;
  }

  private computeIsSubmissionCompleted(
    data: RegistrantData | null,
    formDone: boolean,
    docsDone: boolean,
    paymentDone: boolean
  ): boolean {
    if (!data) {
      return false;
    }

    // Dashboard completion should not depend solely on back-office approval.
    // Once applicant has paid and completed form + uploads, mark as submitted.
    if (paymentDone && formDone && docsDone) {
      return true;
    }

    const approvalStatusKey = normalizeApplicationStatusKey(data.approval_status);
    return (STATUS_MATCHERS.submissionCompleted as readonly string[]).includes(approvalStatusKey);
  }

  private navigateToRelevantFormStep(): void {
    const registrant = this.registrantData();
    const personalDone = this.computeIsPersonalSectionCompleted(registrant);
    const kinDone = this.computeIsKinSectionCompleted(registrant);
    const academicDone = this.computeIsAcademicSectionCompleted(registrant);
    const docsDone = this.computeAreDocumentsUploaded(registrant);

    if (!personalDone) {
      this.navigateToFormStep(1);
      return;
    }
    if (!kinDone) {
      this.navigateToFormStep(2);
      return;
    }
    if (!academicDone) {
      this.navigateToFormStep(3);
      return;
    }
    if (!docsDone) {
      this.navigateToFormStep(4);
      return;
    }

    this.navigateToFormStep(5);
  }

  isComplianceIssued(): boolean {
    return this.activeApprovalStatusKey() === 'compliance_required';
  }

  hasApprovalMessage(): boolean {
    return this.activeApprovalStatusKey() !== 'unknown';
  }

  private navigateToFormStep(step: number): void {
    this.router.navigate([ROUTES.admissionForm], {
      queryParams: { step },
    });
  }

  private recomputeDashboardState(): void {
    const registrant = this.registrantData();
    const paymentDone = this.isPaymentCompleted();
    const formDone = this.computeIsFormSectionCompleted(registrant);
    const docsDone = this.computeAreDocumentsUploaded(registrant);
    const submitDone = this.computeIsSubmissionCompleted(registrant, formDone, docsDone, paymentDone);
    this.isApplicationCompleted.set(submitDone);

    this.completedApplication.set(
      registrant
        ? {
          applicationNo: registrant.application_no || '—',
          preferredprogram: registrant.program?.code || registrant.program?.name || '—',
          preferredCourse: registrant.department?.name || registrant.department?.code || '—',
          applicationDate: this.formatDisplayDate(registrant.created_at),
        }
        : null
    );
    this.applicantPhotoUrl.set(registrant?.passport_photo?.file_url || '');

    const steps: ApplicationStep[] = [
      {
        index: 1,
        title: STEP_CONTENT.createAccount.title,
        description: STEP_CONTENT.createAccount.description,
        status: 'completed',
      },
      {
        index: 2,
        title: STEP_CONTENT.chooseCourseAndPay.title,
        description: paymentDone
          ? STEP_CONTENT.chooseCourseAndPay.completedDescription
          : STEP_CONTENT.chooseCourseAndPay.pendingDescription,
        status: paymentDone ? 'completed' : 'active',
        actionLabel: paymentDone ? undefined : ACTION_LABELS.continueApplication,
      },
      {
        index: 3,
        title: STEP_CONTENT.fillApplicationForm.title,
        description: STEP_CONTENT.fillApplicationForm.description,
        status: !paymentDone ? 'inactive' : formDone ? 'completed' : 'active',
        actionLabel: paymentDone && !formDone ? ACTION_LABELS.continueToForm : undefined,
      },
      {
        index: 4,
        title: STEP_CONTENT.uploadDocuments.title,
        description: STEP_CONTENT.uploadDocuments.description,
        status: !formDone ? 'inactive' : docsDone ? 'completed' : 'active',
        actionLabel: formDone && !docsDone ? ACTION_LABELS.continueToForm : undefined,
      },
      {
        index: 5,
        title: STEP_CONTENT.submitApplication.title,
        description: STEP_CONTENT.submitApplication.description,
        status: !docsDone ? 'inactive' : submitDone ? 'completed' : 'active',
      },
    ];

    const completedSteps = steps.filter((step) => step.status === 'completed').length;
    this.applicationSteps.set(steps);
    this.progressPercent.set(submitDone ? 100 : Math.max(20, Math.min(100, completedSteps * 20)));
    this.applyApprovalStatusMessage(registrant, submitDone);
    this.applyHeroStatusContent(registrant, submitDone, paymentDone);

    const pending = !paymentDone;
    this.isPaymentPending.set(pending);
  }

  private applyApprovalStatusMessage(registrant: RegistrantData | null, submitDone: boolean): void {
    const statusDefinition = this.resolveApprovalStatusDefinition(registrant, submitDone);
    const messageConfig = APPROVAL_STATUS_MESSAGES[statusDefinition.key];
    this.activeApprovalStatusKey.set(statusDefinition.key);
    this.approvalStatusLabel.set(statusDefinition.label);
    this.approvalStatusTooltip.set(statusDefinition.description);
    this.approvalStatusIndicatorTone.set(statusDefinition.tone);
    this.approvalMessageTitle.set(messageConfig.title);
    this.approvalMessageDetail.set(this.resolveApprovalStatusDetail(statusDefinition.key, registrant, messageConfig.detail));
    this.approvalMessageTone.set(this.resolveApprovalMessageTone(messageConfig.tone));
  }

  private applyHeroStatusContent(
    registrant: RegistrantData | null,
    submitDone: boolean,
    paymentDone: boolean
  ): void {
    const approvalStatusKey = this.resolveApprovalStatusKey(registrant, submitDone);
    if (approvalStatusKey !== 'unknown') {
      const messageConfig = APPROVAL_STATUS_MESSAGES[approvalStatusKey];
      this.heroTitle.set(messageConfig.title);
      this.heroDescription.set(this.resolveApprovalStatusDetail(approvalStatusKey, registrant, messageConfig.detail));
      this.primaryActionLabel.set(
        approvalStatusKey === 'compliance_required'
          ? ACTION_LABELS.editApplicationDetails
          : ACTION_LABELS.viewApplicationSummary
      );
      return;
    }

    if (!paymentDone) {
      this.heroTitle.set(HERO_CONTENT.pending.title);
      this.heroDescription.set(HERO_CONTENT.pending.description);
      this.primaryActionLabel.set(HERO_CONTENT.pending.actionLabel);
      return;
    }

    this.heroTitle.set(HERO_CONTENT.paid.title);
    this.heroDescription.set(HERO_CONTENT.paid.description);
    this.primaryActionLabel.set(HERO_CONTENT.paid.actionLabel);
  }

  private resolveApprovalStatusDefinition(
    registrant: RegistrantData | null,
    submitDone: boolean
  ): ApplicationStatusDefinition {
    const statusKey = this.resolveApprovalStatusKey(registrant, submitDone);
    return getApplicationStatusDefinition(statusKey);
  }

  private resolveApprovalStatusKey(
    registrant: RegistrantData | null,
    submitDone: boolean
  ): ApplicationStatusKey {
    const statusKey = normalizeApplicationStatusKey(registrant?.approval_status);
    if (statusKey !== 'unknown') {
      return statusKey;
    }
    if (submitDone) {
      return 'submitted';
    }
    return 'unknown';
  }

  private resolveApprovalStatusDetail(
    statusKey: ApplicationStatusKey,
    registrant: RegistrantData | null,
    fallbackMessage: string
  ): string {
    if (statusKey !== 'compliance_required') {
      return fallbackMessage;
    }
    return registrant?.compliance_directive?.trim() ?? fallbackMessage;
  }

  private resolveApprovalMessageTone(tone: string): ApprovalStatusTone {
    if (tone === 'success' || tone === 'warning' || tone === 'danger') {
      return tone;
    }
    return 'info';
  }

  private async buildprogramSelectionOptions(options: Datum[]): Promise<programSelectionOption[]> {
    const departmentCache = new Map<number, Department[]>();

    const selectionOptions = await Promise.all(options.map(async (option) => ({
      applicationId: option.id,
      levelName: option.level.name,
      programName: option.program.name,
      sessionName: option.session.name,
      departments: await this.loadDepartmentsForProgram(option, departmentCache)
    })));

    return selectionOptions.filter((option) => option.departments.length > 0);
  }

  private async loadDepartmentsForProgram(
    option: Datum,
    departmentCache: Map<number, Department[]>
  ): Promise<Department[]> {
    const programId = option.program.id;
    if (!departmentCache.has(programId)) {
      try {
        const response = (await firstValueFrom(this.appService.departments(programId))) as DepartmentsDTO;
        departmentCache.set(programId, response?.data ?? []);
      } catch {
        const fallbackDepartments = option.department ? [option.department] : [];
        departmentCache.set(programId, fallbackDepartments);
      }
    }

    const departments = departmentCache.get(programId) ?? [];
    return this.removeDuplicateDepartments(departments);
  }

  private removeDuplicateDepartments(departments: Department[]): Department[] {
    const uniqueDepartments = new Map<number, Department>();
    departments.forEach((department) => {
      uniqueDepartments.set(department.id, department);
    });
    return Array.from(uniqueDepartments.values());
  }

  private examValueOrPending(value: string | null | undefined): string {
    const trimmedValue = value?.trim() ?? '';
    if (!trimmedValue || trimmedValue === '—') {
      return SHORTLISTED_EXAM_INFO.pendingValue;
    }
    return trimmedValue;
  }

  private formatDisplayDate(value: string | Date | undefined): string {
    if (!value) {
      return '—';
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return '—';
    }
    return date.toLocaleDateString('en-GB');
  }
}
