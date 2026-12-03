# Graph Report - StudentManagementPortalv3  (2026-12-03)

## Corpus Check
- 199 files · ~126,599 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2178 nodes · 4486 edges · 157 communities (96 shown, 61 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cfc2faba`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ReturningFlowService
- LayoutService
- DataTableComponent
- programComponent
- AcademicHistoryComponent
- AdmittedFlowService
- admissionform.component.ts
- ReturningPaymentComponent
- PaymentReceiptService
- AdmissionFormComponent
- PendingPaymentFlowComponent
- pending-payment-flow.component.ts
- dashboard.service.ts
- Returning Dashboard Template
- app.config.ts
- TraceabilitySeeder
- Academic History Form Template
- PasswordResetComponent
- ThemeService
- qr-code-matrix.ts
- ApplicationSummaryComponent
- PersonalDetailsComponent
- TraceabilitySeeder
- payment-receipt.component.ts
- Exeat
- AdmittedPaymentComponent
- AuthService
- UploadFormComponent
- UserPortalService
- hostel.constants.ts
- ApplicationService
- Admission Portal Login Template
- application.service.ts
- OtpPageComponent
- AppConfigService
- auth-session.store.ts
- options
- Project Knowledge Graph (graphify-out/)
- admitted-payment.component.ts
- SidebarComponent
- ReturningCoursesComponent
- student-profile.ts
- exceljs
- resolveHttpErrorMessage
- .toRecord
- hostel.types.ts
- personaldetailsdto.ts
- payment-workflow.service.ts
- karma-jasmine-html-reporter
- JwtService
- application-guideline.data.ts
- registrantdatadto.ts
- HostelService
- PaginationComponent
- Admission Stepper Flow
- dependencies
- @angular/compiler
- App Data Table Component
- returning-flow.service.ts
- TopbarComponent
- ProfileSectionCardComponent
- returning-student.routes.ts
- PaymentComponent
- Hostels, Allocation, Reallocation & Exeat: API Guide for the Angular Frontend
- Payment History Template
- CONSMMEF Institutional Seal (favicon-sized crest)
- production
- scripts
- .prettierrc.json
- student-profile.constants.ts
- SignUpComponent
- sign-up.component.ts
- Legacy Applicant Dashboard Template
- ErrorHandler
- staging
- consmeff
- consmeff-login.component.ts
- registered-courses.ts
- NavigationAccessService
- date-fns
- Country Flag Sprite Sheet (flags_responsive.png)
- angular.json
- development
- devDependencies
- payment-format.ts
- admitted-flow.service.ts
- PaymentReceiptComponent
- exeat-application-dialog.component.ts
- Payment Row Template
- returning-payment.component.ts
- xDashboardComponent
- Sidebar Navigation Template
- architect
- @angular/forms
- ReturningHostelComponent
- app.menu.ts
- FilterSelectComponent
- DesignerService
- functions.ts
- MIT License (Sakai template)
- package.json
- Department
- PortalShellComponent
- @angular-eslint/eslint-plugin
- vercel.json
- MoveRequestDialogComponent
- @angular/platform-browser
- chart.js
- courseregistration.dto.ts
- student-fees.dto.ts
- auth.service.ts
- error.interceptor.ts
- application/payment.data.ts
- @angular/platform-browser-dynamic
- @angular/router
- QrCodeComponent
- jasmine-core
- buildPaymentReceiptVerificationPath
- eslint-config-airbnb-typescript
- eslint-config-prettier
- eslint-import-resolver-typescript
- eslint-plugin-import
- StatusTone
- student-profile.service.ts
- jwt-decode
- karma
- karma-chrome-launcher
- karma-coverage
- karma-jasmine
- @angular/common
- primeicons
- primeng
- rxjs
- tailwindcss-primeui
- tslib
- @types/node
- zone.js
- postcss
- prettier
- tailwindcss
- @types/jasmine
- typescript
- @typescript-eslint/eslint-plugin
- @typescript-eslint/parser
- environment.prod.ts
- environment.staging.ts
- name-format.ts
- autoprefixer
- @angular-eslint/template-parser
- @angular-eslint/eslint-plugin-template
- @angular/compiler-cli
- eslint-config-airbnb-base
- StudentProfileOptionsService
- ProfileSectionCardComponent

## God Nodes (most connected - your core abstractions)
1. `ApplicationService` - 98 edges
2. `AdmittedFlowService` - 54 edges
3. `AdmissionFormComponent` - 53 edges
4. `ReturningFlowService` - 51 edges
5. `AcademicHistoryComponent` - 48 edges
6. `PendingPaymentFlowComponent` - 44 edges
7. `ReturningPaymentComponent` - 37 edges
8. `ApplicationSummaryComponent` - 33 edges
9. `AuthSessionStore` - 32 edges
10. `HostelService` - 31 edges

## Surprising Connections (you probably didn't know these)
- `StatusTone` --semantically_similar_to--> `Payment Row Template`  [INFERRED] [semantically similar]
  src/app/shared/components/status-indicator/status-indicator.component.ts → src/app/pages/payment/payment.component.html
- `Admission Stepper Flow` --semantically_similar_to--> `Application Progress Widget`  [INFERRED] [semantically similar]
  src/app/pages/admissionform/admissionform.component.html → src/app/pages/xdashboard/dashboard.component.html
- `MIT License (Sakai template)` --references--> `Sakai19 Angular Project`  [INFERRED]
  LICENSE.md → README.md
- `Dashboard Template` --semantically_similar_to--> `Legacy Applicant Dashboard Template`  [INFERRED] [semantically similar]
  src/app/pages/dashboard/dashboard.component.html → src/app/pages/xdashboard/dashboard.component.html
- `Pending Payment Flow Component` --shares_data_with--> `Payment History Template`  [INFERRED]
  src/app/pages/dashboard/dashboard.component.html → src/app/pages/payment/payment.component.html

## Import Cycles
- None detected.

## Communities (157 total, 61 thin omitted)

### Community 0 - "ReturningFlowService"
Cohesion: 0.06
Nodes (9): StudentDashboardAnnouncement, StudentDashboardCoursesInfo, StudentDashboardFeeInfo, StudentFeePlan, ReturningProfileComponent, Component, ReturningFlowService, ReturningProfileTab (+1 more)

### Community 1 - "LayoutService"
Cohesion: 0.08
Nodes (14): HostBinding, AppConfigurator, KeyOfType, presets, SurfacesType, Component, AppMenuitem, Component (+6 more)

### Community 2 - "DataTableComponent"
Cohesion: 0.22
Nodes (6): DATA_TABLE_CONFIG, DataTableComponent, Component, DataTableColumn, DataTableColumnAlign, DataTableRowContext

### Community 3 - "programComponent"
Cohesion: 0.09
Nodes (12): AppInitResponse, AppInitResponseDTO, Convert, DepartmentsDTO, Faculty, Level, OpenApplicationDTO, Session (+4 more)

### Community 5 - "AdmittedFlowService"
Cohesion: 0.06
Nodes (11): ADMITTED_PROFILE_PAGE_COPY, ADMITTED_PROFILE_TAB, ADMITTED_PROFILE_TABS, FLAGGED_ADMISSION_DOCUMENTS_COPY, SUBMIT_VERIFICATION_LABELS, AdmittedProfileTab, AdmittedFlowService, Injectable (+3 more)

### Community 6 - "admissionform.component.ts"
Cohesion: 0.09
Nodes (21): formstepDTO, Countries, States, CertificateOfBirth, LGA, TAcademicHistory, TNextOfKinDTO, TOLevelResult (+13 more)

### Community 9 - "AdmissionFormComponent"
Cohesion: 0.10
Nodes (3): RegistrantData, AdmissionFormComponent, Component

### Community 10 - "PendingPaymentFlowComponent"
Cohesion: 0.10
Nodes (4): getApplicationStatusDefinition(), normalizeApplicationStatusKey(), PendingPaymentFlowComponent, Component

### Community 11 - "pending-payment-flow.component.ts"
Cohesion: 0.09
Nodes (28): APPLICATION_STATUS_DEFINITIONS, APPLICATION_STATUS_DESCRIPTIONS, APPLICATION_STATUS_LABELS, APPLICATION_STATUS_OPTIONS, APPLICATION_STATUS_ORDER, APPLICATION_STATUS_TONES, ApplicationStatusDefinition, ApplicationStatusKey (+20 more)

### Community 12 - "dashboard.service.ts"
Cohesion: 0.10
Nodes (19): HierarchyInfo, HierarchyLevel, HierarchySummary, HierarchyTreeNode, LevelInfo, SupplyChainHierarchy, TimelineEvent, ActivityLog (+11 more)

### Community 13 - "Returning Dashboard Template"
Cohesion: 0.10
Nodes (30): Acceptance Fee Invoice Generation, Admitted Acceptance Payment Template, Admitted Course Registration Slip, Payment-Gated Course Registration, Admitted Courses Template, Acceptance-Paid Dashboard State Switch, Admitted Dashboard Template, Three-Installment School Fee Policy (+22 more)

### Community 14 - "app.config.ts"
Cohesion: 0.09
Nodes (13): AppComponent, Component, appConfig, GlobalLoadingComponent, Component, appRoutes, INACTIVITY_PROVIDERS, InactivityService (+5 more)

### Community 15 - "TraceabilitySeeder"
Cohesion: 0.14
Nodes (11): adopt(), fulfilled(), crypto, fs, main(), path, TraceabilitySeeder(), rejected() (+3 more)

### Community 16 - "Academic History Form Template"
Cohesion: 0.12
Nodes (25): Cascading State to Local Government Dropdown Pattern, PrimeNG Reactive Form Control Convention, Awaiting Result Conditional Exam Grades Branch, Exam Attempt Count FormArray (Sittings), JAMB Details Sub-Form, Optional Other Qualifications FormArray, School Completion Age Validation, Academic History Form Template (+17 more)

### Community 18 - "ThemeService"
Cohesion: 0.17
Nodes (4): RequestPasswordResetComponent, Component, ThemeService, Injectable

### Community 19 - "qr-code-matrix.ts"
Cohesion: 0.05
Nodes (71): QR_ALIGNMENT_PATTERN_CENTERS, QR_CODE_CONFIG, QR_CODE_DEFAULTS, QR_ERROR_CORRECTION_INDICATORS, QR_FORMAT_INFORMATION, QR_GALOIS_FIELD, QR_MASK_PENALTY, QR_PAD_CODEWORDS (+63 more)

### Community 20 - "ApplicationSummaryComponent"
Cohesion: 0.15
Nodes (4): TPersonalDetailDTO, formatFileSize(), ApplicationSummaryComponent, Component

### Community 22 - "TraceabilitySeeder"
Cohesion: 0.16
Nodes (6): TraceabilityEvent, crypto, fs, main(), path, TraceabilitySeeder

### Community 23 - "payment-receipt.component.ts"
Cohesion: 0.18
Nodes (14): PAYMENT_RECEIPT_CONFIG, PAYMENT_RECEIPT_DOWNLOAD, PAYMENT_RECEIPT_FIELD_LABELS, PAYMENT_RECEIPT_MESSAGES, PAYMENT_RECEIPT_NOTICES, PAYMENT_RECEIPT_RESULT, PAYMENT_RECEIPT_STATE, PaymentReceiptField (+6 more)

### Community 24 - "Exeat"
Cohesion: 0.10
Nodes (7): Exeat, ReturningExeatDetailComponent, Component, ReturningExeatsComponent, Component, ExeatCancellationService, Injectable

### Community 26 - "AuthService"
Cohesion: 0.15
Nodes (3): LoginResponse, AuthService, Injectable

### Community 28 - "UserPortalService"
Cohesion: 0.05
Nodes (22): HostListener, PortalEntryStubComponent, Component, AppFooter, Component, AppLayout, Component, AppSidebar (+14 more)

### Community 29 - "hostel.constants.ts"
Cohesion: 0.17
Nodes (22): CANCELLABLE_EXEAT_STAGES, EXEAT_STAGE_BADGES, EXEAT_STAGE_FILTER_OPTIONS, HOSTEL_DATE_FORMATS, HOSTEL_MESSAGES, HOSTEL_PAGE_CONFIG, HOSTEL_PAGE_COPY, HOSTEL_ROUTES (+14 more)

### Community 30 - "ApplicationService"
Cohesion: 0.12
Nodes (4): AcceptanceFee, StudentSingleResponse, ApplicationService, Injectable

### Community 31 - "Admission Portal Login Template"
Cohesion: 0.13
Nodes (18): Personal Details Step Component, Dual-Mode OTP Flow (verify vs reset), OTP Form (six-box entry), OTP Page Template, OTP Resend Countdown, Password Strength Checklist, Password Reset Successful Dialog, Password Reset Template (+10 more)

### Community 32 - "application.service.ts"
Cohesion: 0.16
Nodes (9): CountryDTO, LGA, LGADTO, StatesDTO, PasswordChangePayload, PreRegistrationDataDTO, RegistrantDataDTO, RegStoreService (+1 more)

### Community 33 - "OtpPageComponent"
Cohesion: 0.17
Nodes (3): OtpPageComponent, Component, ViewChildren

### Community 34 - "AppConfigService"
Cohesion: 0.20
Nodes (3): AppConfigService, Injectable, AppState

### Community 35 - "auth-session.store.ts"
Cohesion: 0.12
Nodes (20): NgModule, sidebarStateDTO, TPaymentQueryState, SearchInputComponent, Component, TraceabilityModule, AuthSessionCookieState, AuthSessionState (+12 more)

### Community 36 - "options"
Cohesion: 0.18
Nodes (15): options, assets, browser, index, inlineStyleLanguage, outputPath, polyfills, scripts (+7 more)

### Community 37 - "Project Knowledge Graph (graphify-out/)"
Cohesion: 0.20
Nodes (15): AST-Only Update (No API Cost), Community Structure, Cross-File Relationships, God Nodes, graphify-out/graph.json, graphify-out/GRAPH_REPORT.md, graphify, graphify explain (+7 more)

### Community 38 - "admitted-payment.component.ts"
Cohesion: 0.14
Nodes (7): ADMITTED_PAYMENT_ROUTES, PAYMENT_REFERENCE_QUERY_PARAMS, AdmittedAcceptancePaymentComponent, Component, AdmittedDashboardComponent, Component, readPaymentReferenceFromQuery()

### Community 40 - "ReturningCoursesComponent"
Cohesion: 0.15
Nodes (3): ReturningCoursesComponent, Component, ResitCourse

### Community 41 - "student-profile.ts"
Cohesion: 0.19
Nodes (20): StudentAddressPayload, StudentGuardianPayload, StudentProfileUpdatePayload, formatDateOnly(), padDatePart(), parseDateOnly(), buildAddressPayload(), buildGuardianPayload() (+12 more)

### Community 43 - "resolveHttpErrorMessage"
Cohesion: 0.44
Nodes (7): HTTP_ERROR_MESSAGE_KEYS, findFirstText(), readErrorMessage(), readFirstFieldError(), readFirstText(), resolveHttpErrorMessage(), toRecord()

### Community 44 - ".toRecord"
Cohesion: 0.16
Nodes (4): PaginatedPaymentsResponse, StudentCgpaTrendResponse, StudentDashboardResponse, StudentResultsResponse

### Community 45 - "hostel.types.ts"
Cohesion: 0.12
Nodes (21): ApplicationStatusTone, EXEAT_STAGE, EXEAT_TYPE, HOSTEL_API_PATHS, HOSTEL_QUERY_PARAMS, BedLocation, CreateExeat, CreateReallocationRequest (+13 more)

### Community 46 - "personaldetailsdto.ts"
Cohesion: 0.22
Nodes (8): AcademicHistory, Address, AryParentOrGuardian, CertificateOfBirth, OLevelResult, PersonalDetailDTO, Subject, UtmeResult

### Community 47 - "payment-workflow.service.ts"
Cohesion: 0.19
Nodes (9): StudentFeePaymentPayload, PaymentRefResponse, PaymentWorkflowHooks, PaymentWorkflowService, PaystackCallbackResponse, PaystackHandler, PaystackPopType, PaystackSetupConfig (+1 more)

### Community 50 - "application-guideline.data.ts"
Cohesion: 0.12
Nodes (17): ApplicationFeeAmounts, ApplicationGuidelineContent, buildApplicationFeeHeading(), buildApplicationGuidelineContent(), DEFAULT_APPLICATION_FEE_AMOUNTS, GuidelineSection, convertBelowThousandToWords(), convertWholeNumberToWords() (+9 more)

### Community 51 - "registrantdatadto.ts"
Cohesion: 0.10
Nodes (22): ACADEMIC_HISTORY_ATTEMPT_OPTIONS, ACADEMIC_HISTORY_AWAITING_RESULT_OPTION, ACADEMIC_HISTORY_NO_GRADE_OPTION, ACADEMIC_HISTORY_RULES, AcademicHistory, Address, AryParentOrGuardian, Country (+14 more)

### Community 52 - "HostelService"
Cohesion: 0.20
Nodes (5): HostelAllocation, HostelListQuery, PaginatedHostelResponse, HostelService, Injectable

### Community 53 - "PaginationComponent"
Cohesion: 0.17
Nodes (4): PAGINATION_CONFIG, PaginationComponent, Component, PaginationItem

### Community 54 - "Admission Stepper Flow"
Cohesion: 0.29
Nodes (8): Admission Stepper Flow, Academic History Step Component, Application Summary Step Component, Next of Kin Step Component, Document Upload Step Component, Form Step Status Gating, Application Guidelines Dialog, Admission Requirements (SSCE, documents, fee, JAMB)

### Community 55 - "dependencies"
Cohesion: 0.18
Nodes (11): @angular/animations, @angular/core, chartjs-adapter-date-fns, @ngrx/signals, dependencies, @angular/animations, @angular/core, chartjs-adapter-date-fns (+3 more)

### Community 57 - "App Data Table Component"
Cohesion: 0.40
Nodes (5): Payment Table Columns, App Data Table Component, Row Template Projection, Sortable Column Headers, Loading and Empty State Messaging

### Community 58 - "returning-flow.service.ts"
Cohesion: 0.12
Nodes (15): RETURNING_PROFILE_TOAST_SUMMARY, RETURNING_STUDENT_PAYMENT_LABEL, RETURNING_STUDENT_PROFILE_MESSAGE, RETURNING_STUDENT_STATUS_LABEL, StudentCgpaTrendItem, StudentResultItem, CgpaThreshold, CourseReviewState (+7 more)

### Community 60 - "ProfileSectionCardComponent"
Cohesion: 0.24
Nodes (3): ProfileField, ProfileSectionCardComponent, Component

### Community 61 - "returning-student.routes.ts"
Cohesion: 0.11
Nodes (10): ReturningCgpaTrackerComponent, Component, ReturningDashboardComponent, Component, ReturningResultsComponent, Component, ButtonComponent, ButtonType (+2 more)

### Community 63 - "Hostels, Allocation, Reallocation & Exeat: API Guide for the Angular Frontend"
Cohesion: 0.10
Nodes (19): 10. Angular checklist, 11. Edge cases, 1. Overview, 2. Permissions, 3. Halls, rooms, beds, 4. Bulk upload of bed spaces, 5.1 One student, 5.2 Upload allocations made off the system (+11 more)

### Community 64 - "Payment History Template"
Cohesion: 0.29
Nodes (8): Payment History Template, Search / Sort / Paginate Toolbar Pattern, Quick Actions Navigation, App Filter Select Component, App Pagination Component, Ellipsis Page Windowing, Page Size Control, App Search Input Component

### Community 65 - "CONSMMEF Institutional Seal (favicon-sized crest)"
Cohesion: 0.36
Nodes (10): Crest Iconography: Lamp of Nursing, Crescent, Circular Motto Band, CONSMMEF Institutional Seal (favicon-sized crest), Browser Tab / App Icon Identity Slot, Purple Abstract Loop Favicon Mark, SVG Pattern Fill Wrapping a Base64 PNG (not true vector art), Wide Horizontal Logo Wordmark (SVG-wrapped raster, 1358x311), Brand Palette: Magenta Wordmark, Cyan Subtitle, Red-Blue Shield, Institution Identity: College of Nursing Sciences, Muslim Medical Foundation (+2 more)

### Community 66 - "production"
Cohesion: 0.22
Nodes (9): build, builder, configurations, defaultConfiguration, production, budgets, buildTarget, fileReplacements (+1 more)

### Community 67 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, format, lint, lint:fix, ng, start, test (+1 more)

### Community 68 - ".prettierrc.json"
Cohesion: 0.22
Nodes (8): bracketSameLine, overrides, printWidth, semi, singleQuote, tabWidth, trailingComma, useTabs

### Community 69 - "student-profile.constants.ts"
Cohesion: 0.14
Nodes (22): ADDRESS_FIELDS, NEXT_OF_KIN_FIELDS, NEXT_OF_KIN_TITLE_OPTIONS, PERSONAL_CONTACT_FIELDS, PROFILE_FIELD_INPUT_TYPE, PROFILE_SECTION_CARD_LABEL, STUDENT_PROFILE_DATE_OF_BIRTH_FORMAT, STUDENT_PROFILE_DISABILITY_LABEL (+14 more)

### Community 71 - "sign-up.component.ts"
Cohesion: 0.14
Nodes (9): AppFloatingConfigurator, Component, Access, Component, Error, Component, Logout, Component (+1 more)

### Community 72 - "Legacy Applicant Dashboard Template"
Cohesion: 0.33
Nodes (6): Pending Payment Flow Component, Dashboard Template, Application Progress Widget, Sidebar Component, Topbar Component, Legacy Applicant Dashboard Template

### Community 74 - "staging"
Cohesion: 0.25
Nodes (8): serve, staging, builder, configurations, defaultConfiguration, buildTarget, fileReplacements, outputHashing

### Community 75 - "consmeff"
Cohesion: 0.25
Nodes (8): prefix, projectType, root, schematics, sourceRoot, consmeff, style, @schematics/angular:component

### Community 76 - "consmeff-login.component.ts"
Cohesion: 0.16
Nodes (5): ConsmeffLoginComponent, LOGIN_CAROUSEL_IMAGES, PENDING_VERIFICATION_STATUSES, Component, resolveSafeReturnUrl()

### Community 77 - "registered-courses.ts"
Cohesion: 0.14
Nodes (11): RegisteredCourse, AdmittedCoursesComponent, Component, downloadCourseSlipFile(), FIRST_SEMESTER_MARKERS, formatRegisteredCourseLine(), isFirstSemesterRegisteredCourse(), isSecondSemesterRegisteredCourse() (+3 more)

### Community 78 - "NavigationAccessService"
Cohesion: 0.14
Nodes (6): AppMenu, Component, NavigationAccessService, Injectable, PermissionService, Injectable

### Community 80 - "Country Flag Sprite Sheet (flags_responsive.png)"
Cohesion: 0.36
Nodes (8): Country Flag Sprite Sheet (flags_responsive.png), Vertical CSS Sprite Tiling Scheme (44px wide, ~30px rows), PrimeNG Demo/Showcase Asset (assets/demo), Public Landing Page Hero Carousel, Carousel Slide 1 - Nursing Students in Blue Scrubs, Student Cohort Identity and Clinical Training Theme, Carousel Slide 2 - Campus Building Exterior with Nigerian Flag, Nigerian Institution Branding and Campus Facility Identity

### Community 81 - "angular.json"
Cohesion: 0.29
Nodes (6): analytics, cli, newProjectRoot, projects, $schema, version

### Community 82 - "development"
Cohesion: 0.29
Nodes (7): development, aot, buildTarget, namedChunks, optimization, outputHashing, sourceMap

### Community 83 - "devDependencies"
Cohesion: 0.29
Nodes (7): @angular-devkit/build-angular, eslint, devDependencies, @angular/cli, @angular-devkit/build-angular, eslint, @angular/cli

### Community 84 - "payment-format.ts"
Cohesion: 0.16
Nodes (12): PAYMENT_STATUS_CLASS, displayPaymentValue(), FAILED_STATUS_KEYWORDS, formatPaymentCurrency(), formatPaymentDate(), formatPaymentDateTime(), isSuccessfulPaymentStatus(), matchesAnyKeyword() (+4 more)

### Community 85 - "admitted-flow.service.ts"
Cohesion: 0.25
Nodes (9): ACCEPTANCE_PAYMENT_SYNC_CONFIG, AdmissionDocumentType, SchoolFeePaymentRecord, VerificationDocument, buildStudentFeePaymentPayload(), buildStudentFeePaymentPayloadForAmount(), readStudentFeeInstallmentNumbers(), selectMatchingStudentFeePlan() (+1 more)

### Community 86 - "PaymentReceiptComponent"
Cohesion: 0.22
Nodes (3): PaymentReceiptComponent, Component, Inject

### Community 87 - "exeat-application-dialog.component.ts"
Cohesion: 0.20
Nodes (8): EXEAT_TYPE_OPTIONS, HOSTEL_DIALOG_STYLE, ExeatApplicationDraft, EMPTY_EXEAT_DRAFT, ExeatApplicationDialogComponent, Component, isReturnAfterDeparture(), toIsoDateTime()

### Community 88 - "Payment Row Template"
Cohesion: 0.22
Nodes (9): ActivPulse Spectra Branding Link, App Footer Template, Technical Support Message, Admission Form Template, Registration Complete Dialog, Payment Row Template, Receipt Download Action, App Button Component (+1 more)

### Community 89 - "returning-payment.component.ts"
Cohesion: 0.21
Nodes (10): INSTALLMENT_PLURAL_MAPPING, PAYMENT_PAGE_CONFIG, PAYMENT_PLURAL_MAPPING, PAYMENT_RECEIPT_KEYS, PAYMENT_TABLE_COLUMNS, PAYMENT_TYPE_KEYWORDS, PaymentPageView, downloadBlob() (+2 more)

### Community 90 - "xDashboardComponent"
Cohesion: 0.19
Nodes (3): Program, Component, xDashboardComponent

### Community 91 - "Sidebar Navigation Template"
Cohesion: 0.40
Nodes (6): Sidebar Navigation Template, Dark Mode Theme Toggle, Topbar Sidebar Toggle Control, Topbar Template, Application HTML Shell (app-root), External Font and Branding Assets

### Community 92 - "architect"
Cohesion: 0.40
Nodes (5): extract-i18n, test, architect, builder, builder

### Community 94 - "ReturningHostelComponent"
Cohesion: 0.17
Nodes (6): ReallocationRequest, ReturningHostelComponent, Component, describeBedLocation(), describePreferredPlace(), joinLocationParts()

### Community 95 - "app.menu.ts"
Cohesion: 0.20
Nodes (7): SidebarMenuItem, featureAccessGuard(), ProtectedPageFeature, RETURNING_FIRST_INSTALLMENT_FEATURES, ALL_ROLES, RoleId, UserToken

### Community 96 - "FilterSelectComponent"
Cohesion: 0.40
Nodes (4): FilterSelectComponent, Component, Input, Output

### Community 99 - "MIT License (Sakai template)"
Cohesion: 0.50
Nodes (4): MIT License (Sakai template), PrimeTek (copyright holder), Angular CLI Build and Test Workflow, Sakai19 Angular Project

### Community 100 - "package.json"
Cohesion: 0.50
Nodes (3): name, private, version

### Community 101 - "Department"
Cohesion: 0.38
Nodes (3): Datum, Department, programSelectionOption

### Community 108 - "courseregistration.dto.ts"
Cohesion: 0.18
Nodes (6): AvailableCourse, AvailableCoursesResponse, CourseInfo, flattenRegisteredCoursesResponse(), RegisterCoursesPayload, RegisteredCoursesResponse

### Community 109 - "student-fees.dto.ts"
Cohesion: 0.22
Nodes (6): StudentFeePartPaymentConfig, StudentFeePartPaymentEntry, StudentFeePartPaymentMode, StudentFeePlanResponse, StudentSchoolFeePaymentStatus, StudentSchoolFeeStatus

### Community 110 - "auth.service.ts"
Cohesion: 0.24
Nodes (8): ProfileFailResponse, ProfilePayload, ProfileSuccessResponse, validationCheckDTO, AuthEmailPayload, AuthOtpPayload, AuthOtpTokenResponse, RefreshTokenResponse

### Community 111 - "error.interceptor.ts"
Cohesion: 0.33
Nodes (8): SKIP_ERROR_TOAST, buildErrorSummary(), collectMessages(), collectMessagesRecursively(), errorInterceptor(), extractHttpErrorMessage(), extractObjectMessage(), INTERCEPTOR_SUMMARIES

### Community 112 - "application/payment.data.ts"
Cohesion: 0.25
Nodes (3): PaymentReceiptVerification, PaymentRefResponse, PaymentStatus

### Community 115 - "QrCodeComponent"
Cohesion: 0.25
Nodes (7): Behaviour when the value cannot be encoded, Capacity, Encoder internals, First consumer, Inputs, QrCodeComponent, Usage

### Community 123 - "StatusTone"
Cohesion: 0.50
Nodes (4): Compliance Directive Notice, Edit Lock Policy, App Status Indicator Component, StatusTone

### Community 124 - "student-profile.service.ts"
Cohesion: 0.14
Nodes (12): STUDENT_PROFILE_MESSAGE, EditableProfileSection, ProfileSaveResult, ProfileSectionDraft, StudentSingleData, StudentProfileService, Injectable, StudentProfileDetailsComponent (+4 more)

### Community 149 - "name-format.ts"
Cohesion: 0.38
Nodes (9): buildStudentDisplayName(), composeDisplayName(), formatStructuredName(), normalizeDisplayName(), normalizeNamePart(), splitDisplayName(), StructuredNameInput, StructuredNameParts (+1 more)

### Community 157 - "StudentProfileOptionsService"
Cohesion: 0.26
Nodes (3): StudentProfileOptionsService, Injectable, Inject

### Community 158 - "ProfileSectionCardComponent"
Cohesion: 0.33
Nodes (5): Behaviour, Inputs, ProfileSectionCardComponent, StudentProfileDetailsComponent, Usage

## Ambiguous Edges - Review These
- `Edit Lock Policy` → `App Status Indicator Component`  [AMBIGUOUS]
  src/app/shared/components/status-indicator/status-indicator.component.html · relation: conceptually_related_to
- `Sidebar Navigation Template` → `Application HTML Shell (app-root)`  [AMBIGUOUS]
  src/index.html · relation: conceptually_related_to
- `Country Flag Sprite Sheet (flags_responsive.png)` → `Nigerian Institution Branding and Campus Facility Identity`  [AMBIGUOUS]
  src/assets/demo/flags/flags_responsive.png · relation: conceptually_related_to
- `PrimeNG Demo/Showcase Asset (assets/demo)` → `Public Landing Page Hero Carousel`  [AMBIGUOUS]
  src/assets/demo/flags/flags_responsive.png · relation: conceptually_related_to
- `Purple Abstract Loop Favicon Mark` → `Brand Palette: Magenta Wordmark, Cyan Subtitle, Red-Blue Shield`  [AMBIGUOUS]
  src/assets/images/favicon.png · relation: conceptually_related_to
- `Wide Horizontal Logo Wordmark (SVG-wrapped raster, 1358x311)` → `Institution Identity: College of Nursing Sciences, Muslim Medical Foundation`  [AMBIGUOUS]
  src/assets/images/logo.svg · relation: conceptually_related_to

## Knowledge Gaps
- **291 isolated node(s):** `useTabs`, `tabWidth`, `trailingComma`, `semi`, `singleQuote` (+286 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **61 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Edit Lock Policy` and `App Status Indicator Component`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Sidebar Navigation Template` and `Application HTML Shell (app-root)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Country Flag Sprite Sheet (flags_responsive.png)` and `Nigerian Institution Branding and Campus Facility Identity`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `PrimeNG Demo/Showcase Asset (assets/demo)` and `Public Landing Page Hero Carousel`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Purple Abstract Loop Favicon Mark` and `Brand Palette: Magenta Wordmark, Cyan Subtitle, Red-Blue Shield`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Wide Horizontal Logo Wordmark (SVG-wrapped raster, 1358x311)` and `Institution Identity: College of Nursing Sciences, Muslim Medical Foundation`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `ApplicationService` connect `ApplicationService` to `programComponent`, `admissionform.component.ts`, `PaymentReceiptService`, `pending-payment-flow.component.ts`, `ApplicationSummaryComponent`, `payment-receipt.component.ts`, `UploadFormComponent`, `StudentProfileOptionsService`, `application.service.ts`, `auth-session.store.ts`, `.toRecord`, `payment-workflow.service.ts`, `registrantdatadto.ts`, `returning-flow.service.ts`, `admitted-flow.service.ts`, `PaymentReceiptComponent`, `returning-payment.component.ts`, `app.menu.ts`, `courseregistration.dto.ts`, `student-fees.dto.ts`, `application/payment.data.ts`, `.states`, `student-profile.service.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._