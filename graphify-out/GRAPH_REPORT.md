# Graph Report - StudentManagementPortalv3  (2026-11-30)

## Corpus Check
- 190 files · ~119,187 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2026 nodes · 4061 edges · 158 communities (91 shown, 67 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 93 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f2523ace`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ReturningFlowService
- LayoutService
- DataTableComponent
- program.component.ts
- AcademicHistoryComponent
- AdmittedFlowService
- admissionform.component.ts
- ReturningPaymentComponent
- PaymentComponent
- AdmissionFormComponent
- PendingPaymentFlowComponent
- pending-payment-flow.component.ts
- dashboard.service.ts
- Returning Dashboard Template
- consmeff-login.component.ts
- TraceabilitySeeder
- Academic History Form Template
- ThemeService
- LoadingService
- qr-code-matrix.ts
- ApplicationSummaryComponent
- PersonalDetailsComponent
- TraceabilitySeeder
- payment-receipt.component.ts
- UserPortalService
- AdmittedPaymentComponent
- AuthService
- UploadFormComponent
- AppSidebar
- PaymentRefResponse
- ApplicationService
- Admission Portal Login Template
- NextOfKinComponent
- OtpPageComponent
- AppConfigService
- sign-up.component.ts
- options
- Project Knowledge Graph (graphify-out/)
- payment.component.ts
- application-guideline.data.ts
- ReturningCoursesComponent
- student-profile.ts
- exceljs
- http-error-message.ts
- CountryDTO
- PaymentReceiptService
- personaldetailsdto.ts
- payment-workflow.service.ts
- karma-jasmine-html-reporter
- JwtService
- AdmittedDashboardComponent
- registrantdatadto.ts
- academichistory.component.ts
- PaginationComponent
- Admission Stepper Flow
- dependencies
- InactivityService
- App Data Table Component
- returning-flow.service.ts
- TopbarComponent
- ProfileSectionCardComponent
- returning-student.routes.ts
- auth-session.store.ts
- Registration Form (regForm)
- Payment History Template
- CONSMMEF Institutional Seal (favicon-sized crest)
- production
- scripts
- .prettierrc.json
- student-profile.constants.ts
- SidebarComponent
- app.routes.ts
- Legacy Applicant Dashboard Template
- ErrorHandler
- staging
- consmeff
- ReturningProfileComponent
- registered-courses.ts
- NavigationAccessService
- date-fns
- Country Flag Sprite Sheet (flags_responsive.png)
- angular.json
- development
- devDependencies
- AdmittedProfileComponent
- application.service.ts
- PaymentReceiptComponent
- RegistrantDataDTO
- Payment Row Template
- @angular/core
- eslint
- Sidebar Navigation Template
- architect
- @angular/forms
- ReturningHostelComponent
- .loadSnapshot
- FilterSelectComponent
- DesignerService
- functions.ts
- MIT License (Sakai template)
- package.json
- Department
- PortalShellComponent
- @angular-eslint/eslint-plugin
- vercel.json
- autoprefixer
- @angular/platform-browser
- chart.js
- .loadStudentDashboard
- applicationsummary.component.ts
- auth.routes.ts
- .normalizeStudentHostelOption
- admitted-profile.component.ts
- @angular/platform-browser-dynamic
- @angular/router
- QrCodeComponent
- jasmine-core
- StudentProfileDetailsComponent
- eslint-config-airbnb-typescript
- eslint-config-prettier
- eslint-import-resolver-typescript
- eslint-plugin-import
- AppTopbar
- student-profile.service.ts
- jwt-decode
- karma
- karma-chrome-launcher
- karma-coverage
- karma-jasmine
- AdmittedAcceptancePaymentComponent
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
- StudentSingleResponse
- @angular-eslint/template-parser
- @angular/common
- @angular-eslint/eslint-plugin-template
- ReturningDashboardComponent
- eslint-config-airbnb-base
- StudentProfileOptionsService
- ProfileSectionCardComponent

## God Nodes (most connected - your core abstractions)
1. `ApplicationService` - 104 edges
2. `ReturningFlowService` - 60 edges
3. `AdmittedFlowService` - 54 edges
4. `AdmissionFormComponent` - 53 edges
5. `AcademicHistoryComponent` - 48 edges
6. `PendingPaymentFlowComponent` - 44 edges
7. `ReturningPaymentComponent` - 37 edges
8. `ApplicationSummaryComponent` - 33 edges
9. `AuthSessionStore` - 32 edges
10. `AuthService` - 30 edges

## Surprising Connections (you probably didn't know these)
- `StatusTone` --semantically_similar_to--> `Payment Row Template`  [INFERRED] [semantically similar]
  src/app/shared/components/status-indicator/status-indicator.component.ts → src/app/pages/payment/payment.component.html
- `Admission Stepper Flow` --semantically_similar_to--> `Application Progress Widget`  [INFERRED] [semantically similar]
  src/app/pages/admissionform/admissionform.component.html → src/app/pages/xdashboard/dashboard.component.html
- `StatusTone` --implements--> `App Status Indicator Component`  [EXTRACTED]
  src/app/shared/components/status-indicator/status-indicator.component.ts → src/app/shared/components/status-indicator/status-indicator.component.html
- `MIT License (Sakai template)` --references--> `Sakai19 Angular Project`  [INFERRED]
  LICENSE.md → README.md
- `Dashboard Template` --semantically_similar_to--> `Legacy Applicant Dashboard Template`  [INFERRED] [semantically similar]
  src/app/pages/dashboard/dashboard.component.html → src/app/pages/xdashboard/dashboard.component.html

## Import Cycles
- None detected.

## Communities (158 total, 67 thin omitted)

### Community 0 - "ReturningFlowService"
Cohesion: 0.09
Nodes (3): StudentDashboardAnnouncement, ReturningFlowService, Injectable

### Community 1 - "LayoutService"
Cohesion: 0.08
Nodes (14): HostBinding, AppConfigurator, KeyOfType, presets, SurfacesType, Component, AppMenuitem, Component (+6 more)

### Community 2 - "DataTableComponent"
Cohesion: 0.22
Nodes (6): DATA_TABLE_CONFIG, DataTableComponent, Component, DataTableColumn, DataTableColumnAlign, DataTableRowContext

### Community 3 - "program.component.ts"
Cohesion: 0.06
Nodes (15): AppInitResponse, AppInitResponseDTO, Convert, DepartmentsDTO, Faculty, Level, OpenApplicationDTO, Program (+7 more)

### Community 6 - "admissionform.component.ts"
Cohesion: 0.21
Nodes (9): formstepDTO, CertificateOfBirth, OLevelResult, TNextOfKinDTO, TOLevelResult, TUploadFile, TUtmeResultPayload, FormService (+1 more)

### Community 9 - "AdmissionFormComponent"
Cohesion: 0.08
Nodes (3): AdmissionFormComponent, Component, scrollToPageTop()

### Community 10 - "PendingPaymentFlowComponent"
Cohesion: 0.11
Nodes (5): getApplicationStatusDefinition(), normalizeApplicationStatusKey(), RegistrantData, PendingPaymentFlowComponent, Component

### Community 11 - "pending-payment-flow.component.ts"
Cohesion: 0.09
Nodes (31): APPLICATION_STATUS_DEFINITIONS, APPLICATION_STATUS_DESCRIPTIONS, APPLICATION_STATUS_LABELS, APPLICATION_STATUS_OPTIONS, APPLICATION_STATUS_ORDER, APPLICATION_STATUS_TONES, ApplicationStatusDefinition, ApplicationStatusKey (+23 more)

### Community 12 - "dashboard.service.ts"
Cohesion: 0.10
Nodes (19): HierarchyInfo, HierarchyLevel, HierarchySummary, HierarchyTreeNode, LevelInfo, SupplyChainHierarchy, TimelineEvent, ActivityLog (+11 more)

### Community 13 - "Returning Dashboard Template"
Cohesion: 0.10
Nodes (30): Acceptance Fee Invoice Generation, Admitted Acceptance Payment Template, Admitted Course Registration Slip, Payment-Gated Course Registration, Admitted Courses Template, Acceptance-Paid Dashboard State Switch, Admitted Dashboard Template, Three-Installment School Fee Policy (+22 more)

### Community 14 - "consmeff-login.component.ts"
Cohesion: 0.11
Nodes (13): SKIP_ERROR_TOAST, ConsmeffLoginComponent, LOGIN_CAROUSEL_IMAGES, PENDING_VERIFICATION_STATUSES, Component, buildErrorSummary(), collectMessages(), collectMessagesRecursively() (+5 more)

### Community 15 - "TraceabilitySeeder"
Cohesion: 0.14
Nodes (11): adopt(), fulfilled(), crypto, fs, main(), path, TraceabilitySeeder(), rejected() (+3 more)

### Community 16 - "Academic History Form Template"
Cohesion: 0.12
Nodes (25): Cascading State to Local Government Dropdown Pattern, PrimeNG Reactive Form Control Convention, Awaiting Result Conditional Exam Grades Branch, Exam Attempt Count FormArray (Sittings), JAMB Details Sub-Form, Optional Other Qualifications FormArray, School Completion Age Validation, Academic History Form Template (+17 more)

### Community 17 - "ThemeService"
Cohesion: 0.10
Nodes (9): AppComponent, Component, appConfig, RequestPasswordResetComponent, Component, appRoutes, jwtInterceptor(), ThemeService (+1 more)

### Community 18 - "LoadingService"
Cohesion: 0.19
Nodes (5): GlobalLoadingComponent, Component, LoadingInterceptor(), LoadingService, Injectable

### Community 19 - "qr-code-matrix.ts"
Cohesion: 0.05
Nodes (73): QR_ALIGNMENT_PATTERN_CENTERS, QR_CODE_CONFIG, QR_CODE_DEFAULTS, QR_ERROR_CORRECTION_INDICATORS, QR_FORMAT_INFORMATION, QR_GALOIS_FIELD, QR_MASK_PENALTY, QR_PAD_CODEWORDS (+65 more)

### Community 20 - "ApplicationSummaryComponent"
Cohesion: 0.15
Nodes (4): TPersonalDetailDTO, formatFileSize(), ApplicationSummaryComponent, Component

### Community 21 - "PersonalDetailsComponent"
Cohesion: 0.17
Nodes (3): Countries, PersonalDetailsComponent, Component

### Community 22 - "TraceabilitySeeder"
Cohesion: 0.16
Nodes (6): TraceabilityEvent, crypto, fs, main(), path, TraceabilitySeeder

### Community 23 - "payment-receipt.component.ts"
Cohesion: 0.13
Nodes (17): INSTALLMENT_PLURAL_MAPPING, PAYMENT_PLURAL_MAPPING, PAYMENT_RECEIPT_KEYS, PAYMENT_TABLE_COLUMNS, PAYMENT_RECEIPT_CONFIG, PAYMENT_RECEIPT_DOWNLOAD, PAYMENT_RECEIPT_FIELD_LABELS, PAYMENT_RECEIPT_MESSAGES (+9 more)

### Community 24 - "UserPortalService"
Cohesion: 0.11
Nodes (14): SidebarMenuItem, Dashboard, Component, featureAccessGuard(), ProtectedPageFeature, ALL_ROLES, RoleId, UserToken (+6 more)

### Community 26 - "AuthService"
Cohesion: 0.10
Nodes (5): LoginResponse, PasswordResetComponent, Component, AuthService, Injectable

### Community 28 - "AppSidebar"
Cohesion: 0.17
Nodes (3): HostListener, AppSidebar, Component

### Community 31 - "Admission Portal Login Template"
Cohesion: 0.20
Nodes (11): Dual-Mode OTP Flow (verify vs reset), OTP Form (six-box entry), OTP Page Template, OTP Resend Countdown, Password Reset Successful Dialog, Password Reset Template, Email OTP Request Form, Request Password Reset Template (+3 more)

### Community 32 - "NextOfKinComponent"
Cohesion: 0.18
Nodes (4): AddressComponents, parseAddress(), NextOfKinComponent, Component

### Community 33 - "OtpPageComponent"
Cohesion: 0.18
Nodes (3): OtpPageComponent, Component, ViewChildren

### Community 34 - "AppConfigService"
Cohesion: 0.20
Nodes (3): AppConfigService, Injectable, AppState

### Community 35 - "sign-up.component.ts"
Cohesion: 0.11
Nodes (11): ProfileFailResponse, ProfilePayload, ProfileSuccessResponse, validationCheckDTO, SignUpComponent, Component, AuthEmailPayload, AuthOtpPayload (+3 more)

### Community 36 - "options"
Cohesion: 0.18
Nodes (15): options, assets, browser, index, inlineStyleLanguage, outputPath, polyfills, scripts (+7 more)

### Community 37 - "Project Knowledge Graph (graphify-out/)"
Cohesion: 0.20
Nodes (15): AST-Only Update (No API Cost), Community Structure, Cross-File Relationships, God Nodes, graphify-out/graph.json, graphify-out/GRAPH_REPORT.md, graphify, graphify explain (+7 more)

### Community 38 - "payment.component.ts"
Cohesion: 0.11
Nodes (19): PAYMENT_PAGE_CONFIG, PAYMENT_STATUS_CLASS, PaymentReceiptField, PaginatedPaymentsResponse, PaymentStatus, TPaymentQueryState, SearchInputComponent, Component (+11 more)

### Community 39 - "application-guideline.data.ts"
Cohesion: 0.12
Nodes (17): ApplicationFeeAmounts, ApplicationGuidelineContent, buildApplicationFeeHeading(), buildApplicationGuidelineContent(), DEFAULT_APPLICATION_FEE_AMOUNTS, GuidelineSection, convertBelowThousandToWords(), convertWholeNumberToWords() (+9 more)

### Community 40 - "ReturningCoursesComponent"
Cohesion: 0.15
Nodes (3): ReturningCoursesComponent, Component, ResitCourse

### Community 41 - "student-profile.ts"
Cohesion: 0.17
Nodes (18): StudentAddressPayload, StudentGuardianPayload, StudentProfileUpdatePayload, formatDateOnly(), padDatePart(), buildAddressPayload(), buildGuardianPayload(), buildPersonalContactPayload() (+10 more)

### Community 43 - "http-error-message.ts"
Cohesion: 0.48
Nodes (5): HTTP_ERROR_MESSAGE_KEYS, readErrorMessage(), readFirstText(), resolveHttpErrorMessage(), toRecord()

### Community 44 - "CountryDTO"
Cohesion: 0.20
Nodes (3): CountryDTO, LGADTO, StatesDTO

### Community 45 - "PaymentReceiptService"
Cohesion: 0.15
Nodes (3): PaymentHistoryItem, PaymentReceiptService, Injectable

### Community 46 - "personaldetailsdto.ts"
Cohesion: 0.22
Nodes (8): AcademicHistory, Address, AryParentOrGuardian, CertificateOfBirth, OLevelResult, PersonalDetailDTO, Subject, UtmeResult

### Community 47 - "payment-workflow.service.ts"
Cohesion: 0.21
Nodes (8): PaymentRefResponse, PaymentWorkflowHooks, PaymentWorkflowService, PaystackCallbackResponse, PaystackHandler, PaystackPopType, PaystackSetupConfig, Injectable

### Community 50 - "AdmittedDashboardComponent"
Cohesion: 0.19
Nodes (5): ACCEPTANCE_PAYMENT_SYNC_CONFIG, PAYMENT_REFERENCE_QUERY_PARAMS, AdmittedDashboardComponent, Component, readPaymentReferenceFromQuery()

### Community 51 - "registrantdatadto.ts"
Cohesion: 0.14
Nodes (13): Address, AryParentOrGuardian, Country, Department, Session, State, StudentAdmissionDocuments, StudentDepartment (+5 more)

### Community 52 - "academichistory.component.ts"
Cohesion: 0.22
Nodes (9): ACADEMIC_HISTORY_ATTEMPT_OPTIONS, ACADEMIC_HISTORY_AWAITING_RESULT_OPTION, ACADEMIC_HISTORY_NO_GRADE_OPTION, ACADEMIC_HISTORY_RULES, AcademicHistory, ExamRecord, TAcademicHistory, extractLastYearFromText() (+1 more)

### Community 53 - "PaginationComponent"
Cohesion: 0.17
Nodes (4): PAGINATION_CONFIG, PaginationComponent, Component, PaginationItem

### Community 54 - "Admission Stepper Flow"
Cohesion: 0.20
Nodes (11): Admission Stepper Flow, Academic History Step Component, Application Summary Step Component, Next of Kin Step Component, Document Upload Step Component, Compliance Directive Notice, Form Step Status Gating, Edit Lock Policy (+3 more)

### Community 55 - "dependencies"
Cohesion: 0.18
Nodes (11): @angular/animations, @angular/compiler, chartjs-adapter-date-fns, @ngrx/signals, dependencies, @angular/animations, @angular/compiler, chartjs-adapter-date-fns (+3 more)

### Community 56 - "InactivityService"
Cohesion: 0.31
Nodes (3): INACTIVITY_PROVIDERS, InactivityService, Injectable

### Community 57 - "App Data Table Component"
Cohesion: 0.40
Nodes (5): Payment Table Columns, App Data Table Component, Row Template Projection, Sortable Column Headers, Loading and Empty State Messaging

### Community 58 - "returning-flow.service.ts"
Cohesion: 0.08
Nodes (23): RETURNING_PROFILE_TOAST_SUMMARY, RETURNING_STUDENT_PAYMENT_LABEL, RETURNING_STUDENT_PROFILE_MESSAGE, RETURNING_STUDENT_STATUS_LABEL, AvailableCourse, StudentCgpaTrendItem, StudentCgpaTrendResponse, StudentDashboardCoursesInfo (+15 more)

### Community 60 - "ProfileSectionCardComponent"
Cohesion: 0.23
Nodes (4): ProfileField, ProfileSectionCardComponent, Component, formatDateOfBirth()

### Community 61 - "returning-student.routes.ts"
Cohesion: 0.16
Nodes (8): ReturningCgpaTrackerComponent, Component, ReturningResultsComponent, Component, ButtonComponent, ButtonType, ButtonVariant, Component

### Community 62 - "auth-session.store.ts"
Cohesion: 0.14
Nodes (17): NgModule, sidebarStateDTO, TraceabilityModule, AuthSessionCookieState, AuthSessionState, AuthSessionStore, buildPortalSessionPatch(), clearAuthSessionCookie() (+9 more)

### Community 63 - "Registration Form (regForm)"
Cohesion: 0.29
Nodes (7): Personal Details Step Component, Password Strength Checklist, New Password Reset Form, Applicant Identity Fields, Registration Form (regForm), Signup Password Strength Checklist, New Account Registration Template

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

### Community 71 - "app.routes.ts"
Cohesion: 0.15
Nodes (12): PortalEntryStubComponent, Component, AppFooter, Component, AppLayout, Component, authGuard(), portalEntryGuard() (+4 more)

### Community 72 - "Legacy Applicant Dashboard Template"
Cohesion: 0.33
Nodes (6): Pending Payment Flow Component, Dashboard Template, Application Progress Widget, Sidebar Component, Topbar Component, Legacy Applicant Dashboard Template

### Community 74 - "staging"
Cohesion: 0.25
Nodes (8): serve, staging, builder, configurations, defaultConfiguration, buildTarget, fileReplacements, outputHashing

### Community 75 - "consmeff"
Cohesion: 0.25
Nodes (8): prefix, projectType, root, schematics, sourceRoot, consmeff, style, @schematics/angular:component

### Community 76 - "ReturningProfileComponent"
Cohesion: 0.17
Nodes (3): ReturningProfileComponent, Component, ReturningProfileTab

### Community 77 - "registered-courses.ts"
Cohesion: 0.09
Nodes (18): AvailableCoursesResponse, CourseInfo, RegisterCoursesPayload, RegisteredCourse, RegisteredCoursesResponse, AdmittedCoursesComponent, Component, downloadBlob() (+10 more)

### Community 78 - "NavigationAccessService"
Cohesion: 0.13
Nodes (7): AppMenu, Component, NavigationAccessService, RETURNING_FIRST_INSTALLMENT_FEATURES, Injectable, PermissionService, Injectable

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
Nodes (7): @angular/compiler-cli, @angular-devkit/build-angular, devDependencies, @angular/cli, @angular/compiler-cli, @angular-devkit/build-angular, @angular/cli

### Community 85 - "application.service.ts"
Cohesion: 0.15
Nodes (19): AcceptanceFee, PasswordChangePayload, StudentFeePartPaymentConfig, StudentFeePartPaymentEntry, StudentFeePartPaymentMode, StudentFeePaymentPayload, StudentFeePlan, StudentFeePlanResponse (+11 more)

### Community 86 - "PaymentReceiptComponent"
Cohesion: 0.22
Nodes (4): PaymentReceiptVerification, PaymentReceiptComponent, Component, Inject

### Community 87 - "RegistrantDataDTO"
Cohesion: 0.21
Nodes (4): PreRegistrationDataDTO, RegistrantDataDTO, RegStoreService, Injectable

### Community 88 - "Payment Row Template"
Cohesion: 0.22
Nodes (9): ActivPulse Spectra Branding Link, App Footer Template, Technical Support Message, Admission Form Template, Registration Complete Dialog, Payment Row Template, Receipt Download Action, App Button Component (+1 more)

### Community 91 - "Sidebar Navigation Template"
Cohesion: 0.40
Nodes (6): Sidebar Navigation Template, Dark Mode Theme Toggle, Topbar Sidebar Toggle Control, Topbar Template, Application HTML Shell (app-root), External Font and Branding Assets

### Community 92 - "architect"
Cohesion: 0.40
Nodes (5): extract-i18n, test, architect, builder, builder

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
Cohesion: 0.47
Nodes (3): Datum, Department, programSelectionOption

### Community 109 - "applicationsummary.component.ts"
Cohesion: 0.26
Nodes (8): LGA, States, LGA, parseDateOnly(), ACTIVE_SUMMARY_ACCORDION_VALUES, DocumentRow, LabelValueRow, SUMMARY_ACCORDION_PANEL_VALUES

### Community 110 - "auth.routes.ts"
Cohesion: 0.19
Nodes (8): AppFloatingConfigurator, Component, Access, Component, Error, Component, Logout, Component

### Community 111 - ".normalizeStudentHostelOption"
Cohesion: 0.15
Nodes (4): StudentHostelAllocation, StudentHostelListResponse, StudentHostelOption, StudentHostelRoomOption

### Community 112 - "admitted-profile.component.ts"
Cohesion: 0.44
Nodes (6): ADMITTED_PROFILE_PAGE_COPY, ADMITTED_PROFILE_TAB, ADMITTED_PROFILE_TABS, FLAGGED_ADMISSION_DOCUMENTS_COPY, SUBMIT_VERIFICATION_LABELS, AdmittedProfileTab

### Community 115 - "QrCodeComponent"
Cohesion: 0.25
Nodes (7): Behaviour when the value cannot be encoded, Capacity, Encoder internals, First consumer, Inputs, QrCodeComponent, Usage

### Community 124 - "student-profile.service.ts"
Cohesion: 0.21
Nodes (10): STUDENT_PROFILE_MESSAGE, EditableProfileSection, ProfileSaveResult, ProfileSectionDraft, StudentSingleData, StudentProfileService, Injectable, buildEmptyAddress() (+2 more)

### Community 149 - "name-format.ts"
Cohesion: 0.33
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
- **269 isolated node(s):** `useTabs`, `tabWidth`, `trailingComma`, `semi`, `singleQuote` (+264 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **67 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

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
- **Why does `ApplicationService` connect `ApplicationService` to `program.component.ts`, `admissionform.component.ts`, `pending-payment-flow.component.ts`, `ApplicationSummaryComponent`, `StudentSingleResponse`, `payment-receipt.component.ts`, `UserPortalService`, `UploadFormComponent`, `PaymentRefResponse`, `StudentProfileOptionsService`, `payment.component.ts`, `student-profile.ts`, `CountryDTO`, `PaymentReceiptService`, `payment-workflow.service.ts`, `academichistory.component.ts`, `returning-flow.service.ts`, `auth-session.store.ts`, `registered-courses.ts`, `application.service.ts`, `PaymentReceiptComponent`, `RegistrantDataDTO`, `applicationsummary.component.ts`, `.normalizeStudentHostelOption`, `student-profile.service.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._