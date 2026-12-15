# Graph Report - StudentManagementPortalv3  (2026-12-15)

## Corpus Check
- 199 files · ~84,110 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 75 file(s) not represented in the graph (top: .scss 67, (none) 6, .conf 1)
- WARNING: 75 of 328 files seen (23%) have no supported extractor and are missing from this graph entirely. It may look complete while representing only part of the codebase.

## Summary
- 2176 nodes · 4866 edges · 137 communities (86 shown, 51 thin omitted)
- Extraction: 96% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 167 edges (avg confidence: 0.86)
- Token cost: 327,887 input · 45,548 output

## Graph Freshness
- Built from commit: `0bc483c0`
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
- qr-code.encoder.ts
- ThemeService
- qr-code-matrix.ts
- ApplicationSummaryComponent
- PersonalDetailsComponent
- AppSidebar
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
- academichistory.component.ts
- AppConfigService
- @angular/core
- options
- Project Knowledge Graph (graphify-out/)
- AdmittedDashboardComponent
- SidebarComponent
- ReturningCoursesComponent
- parseDateOnly
- app.routes.ts
- resolveHttpErrorMessage
- .toRecord
- hostel.types.ts
- personaldetailsdto.ts
- payment-workflow.service.ts
- qr-code.constants.ts
- JwtService
- application-guideline.data.ts
- registrantdatadto.ts
- HostelService
- PaginationComponent
- Admission Stepper Flow
- dependencies
- NextOfKinComponent
- App Data Table Component
- returning-flow.service.ts
- TopbarComponent
- ProfileSectionCardComponent
- returning-student.routes.ts
- PaymentComponent
- student-profile.types.ts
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
- build
- consmeff
- consmeff-login.component.ts
- registered-courses.ts
- NavigationAccessService
- ReturningProfileComponent
- Country Flag Sprite Sheet (flags_responsive.png)
- angular.json
- development
- devDependencies
- payment-format.ts
- RegistrantData
- PaymentReceiptComponent
- exeat-application-dialog.component.ts
- Payment Row Template
- returning-payment.component.ts
- qr-code-reed-solomon.ts
- Sidebar Navigation Template
- architect
- StudentProfileDetailsComponent
- ReturningHostelComponent
- auth-session.store.ts
- @angular/common
- DesignerService
- functions.ts
- MIT License (Sakai template)
- package.json
- Department
- ApplicationGuidelineModalComponent
- AppTopbar
- vercel.json
- MoveRequestDialogComponent
- Registration Form (regForm)
- student-dashboard.dto.ts
- application.service.ts
- StudentSchoolFeeStatus
- AuthSessionStore
- InactivityService
- application/payment.data.ts
- PreRegistrationDataDTO
- AdmittedAcceptancePaymentComponent
- QrCodeComponent
- buildProfileSectionPayload
- StudentCgpaTrendResponse
- StudentResultsResponse
- eslint-config-airbnb-typescript@^18.0.0
- eslint-config-prettier@^9.1.2
- eslint-import-resolver-typescript@^3.10.1
- eslint-plugin-import@^2.32.0
- application-status.constants.ts
- StudentSingleData
- eslint@^8.57.1
- karma-chrome-launcher@~3.2.0
- primeicons@^7.0.0
- tailwindcss-primeui
- postcss@^8.4.49
- typescript@~5.6.2
- environment.prod.ts
- environment.staging.ts
- name-format.ts
- @angular/compiler-cli@^19.0.0
- StudentProfileOptionsService

## God Nodes (most connected - your core abstractions)
1. `ApplicationService` - 98 edges
2. `@angular/core` - 97 edges
3. `AdmittedFlowService` - 54 edges
4. `@angular/common` - 53 edges
5. `AdmissionFormComponent` - 53 edges
6. `@angular/router` - 52 edges
7. `ReturningFlowService` - 51 edges
8. `AcademicHistoryComponent` - 48 edges
9. `PendingPaymentFlowComponent` - 44 edges
10. `primeng` - 43 edges

## Surprising Connections (you probably didn't know these)
- `Inputs` --references--> `QrErrorCorrectionLevel`  [INFERRED]
  Docs/qr-code.component.md → src/app/constants/qr-code.types.ts
- `StatusTone` --semantically_similar_to--> `Payment Row Template`  [INFERRED] [semantically similar]
  src/app/shared/components/status-indicator/status-indicator.component.ts → src/app/pages/payment/payment.component.html
- `Encoder internals` --references--> `QrErrorCorrectionLevel`  [INFERRED]
  Docs/qr-code.component.md → src/app/constants/qr-code.types.ts
- `Encoder internals` --references--> `QrCodeMatrix`  [INFERRED]
  Docs/qr-code.component.md → src/app/constants/qr-code.types.ts
- `StudentProfileDetailsComponent` --references--> `StudentSingleData`  [INFERRED]
  Docs/profile-section-card.component.md → src/app/data/application/registrantdatadto.ts

## Import Cycles
- None detected.

## Communities (137 total, 51 thin omitted)

### Community 0 - "ReturningFlowService"
Cohesion: 0.09
Nodes (3): StudentFeePlan, ReturningFlowService, selectStudentFeePlan()

### Community 1 - "LayoutService"
Cohesion: 0.08
Nodes (9): AppConfigurator, KeyOfType, presets, SurfacesType, AppMenuitem, layoutConfig, LayoutService, LayoutState (+1 more)

### Community 2 - "DataTableComponent"
Cohesion: 0.22
Nodes (5): DATA_TABLE_CONFIG, DataTableComponent, DataTableColumn, DataTableColumnAlign, DataTableRowContext

### Community 3 - "programComponent"
Cohesion: 0.06
Nodes (11): AppInitResponse, AppInitResponseDTO, Convert, DepartmentsDTO, Faculty, Level, OpenApplicationDTO, Program (+3 more)

### Community 5 - "AdmittedFlowService"
Cohesion: 0.05
Nodes (10): ADMITTED_PROFILE_PAGE_COPY, ADMITTED_PROFILE_TAB, ADMITTED_PROFILE_TABS, FLAGGED_ADMISSION_DOCUMENTS_COPY, SUBMIT_VERIFICATION_LABELS, AdmittedProfileTab, AdmittedFlowService, AdmittedProfileComponent (+2 more)

### Community 6 - "admissionform.component.ts"
Cohesion: 0.16
Nodes (14): formstepDTO, CertificateOfBirth, LGA, OLevelResult, TNextOfKinDTO, TOLevelResult, TPersonalDetailDTO, TUploadFile (+6 more)

### Community 11 - "pending-payment-flow.component.ts"
Cohesion: 0.17
Nodes (15): ACTION_LABELS, APPROVAL_STATUS_MESSAGES, DashboardApprovalMessage, HERO_CONTENT, POST_PAYMENT_APPROVAL_STATUSES, ROUTES, SHORTLISTED_EXAM_INFO, STATUS_MATCHERS (+7 more)

### Community 12 - "dashboard.service.ts"
Cohesion: 0.10
Nodes (18): HierarchyInfo, HierarchyLevel, HierarchySummary, HierarchyTreeNode, LevelInfo, SupplyChainHierarchy, TimelineEvent, ActivityLog (+10 more)

### Community 13 - "Returning Dashboard Template"
Cohesion: 0.10
Nodes (23): Acceptance Fee Invoice Generation, Admitted Acceptance Payment Template, Admitted Course Registration Slip, Admitted Courses Template, Admitted Dashboard Template, Admitted School Fees Payment Template, Admission Document Verification, Admitted Profile / Document Verification Template (+15 more)

### Community 14 - "app.config.ts"
Cohesion: 0.12
Nodes (8): @angular/platform-browser, AppComponent, appConfig, GlobalLoadingComponent, INACTIVITY_PROVIDERS, jwtInterceptor(), LoadingInterceptor(), LoadingService

### Community 15 - "TraceabilitySeeder"
Cohesion: 0.07
Nodes (16): adopt(), fulfilled(), crypto, fs, main(), path, TraceabilitySeeder(), rejected() (+8 more)

### Community 16 - "Academic History Form Template"
Cohesion: 0.12
Nodes (17): Cascading State to Local Government Dropdown Pattern, PrimeNG Reactive Form Control Convention, Exam Attempt Count FormArray (Sittings), JAMB Details Sub-Form, Optional Other Qualifications FormArray, Academic History Form Template, Summary Document Items List, Application Summary Accordion Template (+9 more)

### Community 17 - "qr-code.encoder.ts"
Cohesion: 0.19
Nodes (19): Encoder internals, Inputs, QR_CODE_DEFAULTS, QrBlockSpecification, QrCodeMatrix, QrErrorCorrectionLevel, QrVersionSpecification, appendBits() (+11 more)

### Community 18 - "ThemeService"
Cohesion: 0.10
Nodes (3): PasswordResetComponent, RequestPasswordResetComponent, ThemeService

### Community 19 - "qr-code-matrix.ts"
Cohesion: 0.11
Nodes (34): ALIGNMENT_DARK_DISTANCES, applyMaskPattern(), buildFormatInformationBits(), buildQrMatrix(), buildVersionInformationBits(), cloneMatrix(), countFinderLikeSequences(), createEmptyMatrix() (+26 more)

### Community 23 - "payment-receipt.component.ts"
Cohesion: 0.18
Nodes (13): PAYMENT_RECEIPT_CONFIG, PAYMENT_RECEIPT_DOWNLOAD, PAYMENT_RECEIPT_FIELD_LABELS, PAYMENT_RECEIPT_MESSAGES, PAYMENT_RECEIPT_NOTICES, PAYMENT_RECEIPT_RESULT, PAYMENT_RECEIPT_STATE, PaymentReceiptField (+5 more)

### Community 24 - "Exeat"
Cohesion: 0.10
Nodes (4): Exeat, ReturningExeatDetailComponent, ReturningExeatsComponent, ExeatCancellationService

### Community 26 - "AuthService"
Cohesion: 0.08
Nodes (3): LoginResponse, OtpPageComponent, AuthService

### Community 28 - "UserPortalService"
Cohesion: 0.10
Nodes (13): SidebarMenuItem, Dashboard, featureAccessGuard(), ProtectedPageFeature, RETURNING_FIRST_INSTALLMENT_FEATURES, portalSegmentGuard(), resolveExpectedPortalSegment(), ADMITTED_USER_TYPES (+5 more)

### Community 29 - "hostel.constants.ts"
Cohesion: 0.18
Nodes (15): rxjs, HOSTEL_DATE_FORMATS, HOSTEL_MESSAGES, HOSTEL_PAGE_CONFIG, HOSTEL_PAGE_COPY, HOSTEL_ROUTES, HOSTEL_TOAST_SUMMARIES, StatusBadge (+7 more)

### Community 30 - "ApplicationService"
Cohesion: 0.12
Nodes (4): PaymentRefResponse, StudentSingleResponse, StudentFeePlanResponse, ApplicationService

### Community 31 - "Admission Portal Login Template"
Cohesion: 0.20
Nodes (8): OTP Form (six-box entry), OTP Page Template, Password Reset Successful Dialog, Password Reset Template, Email OTP Request Form, Request Password Reset Template, Login Form (email + password), Admission Portal Login Template

### Community 32 - "application.service.ts"
Cohesion: 0.15
Nodes (9): Countries, CountryDTO, LGA, States, StatesDTO, RegistrantDataDTO, RegStoreService, AddressComponents (+1 more)

### Community 33 - "academichistory.component.ts"
Cohesion: 0.20
Nodes (10): ACADEMIC_HISTORY_ATTEMPT_OPTIONS, ACADEMIC_HISTORY_AWAITING_RESULT_OPTION, ACADEMIC_HISTORY_NO_GRADE_OPTION, ACADEMIC_HISTORY_RULES, AcademicHistory, ExamRecord, TAcademicHistory, extractLastYearFromText() (+2 more)

### Community 35 - "@angular/core"
Cohesion: 0.20
Nodes (8): @angular/core, @angular/router, sidebarStateDTO, PortalShellComponent, TPaymentQueryState, TraceabilityModule, WidgetsService, SidebarMenuItem

### Community 36 - "options"
Cohesion: 0.27
Nodes (11): options, assets, browser, index, inlineStyleLanguage, outputPath, polyfills, scripts (+3 more)

### Community 37 - "Project Knowledge Graph (graphify-out/)"
Cohesion: 0.20
Nodes (9): Community Structure, Cross-File Relationships, God Nodes, graphify-out/graph.json, graphify-out/GRAPH_REPORT.md, graphify, Project Knowledge Graph (graphify-out/), Raw Source Browsing / Grep Output (+1 more)

### Community 41 - "parseDateOnly"
Cohesion: 0.33
Nodes (7): formatDateOnly(), padDatePart(), parseDateOnly(), buildPersonalContactPayload(), isYoungerThan(), readDisabilityPayload(), readLatestBirthDateForAge()

### Community 42 - "app.routes.ts"
Cohesion: 0.18
Nodes (6): PortalEntryStubComponent, AppFooter, AppLayout, appRoutes, authGuard(), portalEntryGuard()

### Community 43 - "resolveHttpErrorMessage"
Cohesion: 0.39
Nodes (7): HTTP_ERROR_MESSAGE_KEYS, HTTP_FIELD_ERRORS_KEY, findFirstText(), readErrorMessage(), readFirstFieldError(), readFirstText(), toRecord()

### Community 45 - "hostel.types.ts"
Cohesion: 0.11
Nodes (31): CANCELLABLE_EXEAT_STAGES, EMPTY_VALUE_PLACEHOLDER, EXEAT_STAGE, EXEAT_STAGE_BADGES, EXEAT_STAGE_FILTER_OPTIONS, EXEAT_TYPE, EXEAT_TYPE_OPTIONS, HOSTEL_API_PATHS (+23 more)

### Community 46 - "personaldetailsdto.ts"
Cohesion: 0.22
Nodes (8): AcademicHistory, Address, AryParentOrGuardian, CertificateOfBirth, OLevelResult, PersonalDetailDTO, Subject, UtmeResult

### Community 47 - "payment-workflow.service.ts"
Cohesion: 0.14
Nodes (7): PaymentRefResponse, PaymentWorkflowHooks, PaymentWorkflowService, PaystackCallbackResponse, PaystackHandler, PaystackPopType, PaystackSetupConfig

### Community 48 - "qr-code.constants.ts"
Cohesion: 0.15
Nodes (13): QR_ALIGNMENT_PATTERN_CENTERS, QR_CODE_CONFIG, QR_ERROR_CORRECTION_INDICATORS, QR_FORMAT_INFORMATION, QR_MASK_PENALTY, QR_PAD_CODEWORDS, QR_VERSION_BLOCK_TUPLES, QR_VERSION_INFORMATION (+5 more)

### Community 50 - "application-guideline.data.ts"
Cohesion: 0.22
Nodes (12): ApplicationFeeAmounts, buildApplicationFeeHeading(), buildApplicationGuidelineContent(), DEFAULT_APPLICATION_FEE_AMOUNTS, GuidelineSection, convertBelowThousandToWords(), convertWholeNumberToWords(), formatNairaAmount() (+4 more)

### Community 51 - "registrantdatadto.ts"
Cohesion: 0.14
Nodes (13): Address, AryParentOrGuardian, Country, Department, Session, State, StudentAdmissionDocuments, StudentDepartment (+5 more)

### Community 52 - "HostelService"
Cohesion: 0.19
Nodes (4): HostelAllocation, HostelListQuery, PaginatedHostelResponse, HostelService

### Community 53 - "PaginationComponent"
Cohesion: 0.17
Nodes (3): PAGINATION_CONFIG, PaginationComponent, PaginationItem

### Community 54 - "Admission Stepper Flow"
Cohesion: 0.22
Nodes (8): Admission Stepper Flow, Academic History Step Component, Application Summary Step Component, Next of Kin Step Component, Document Upload Step Component, Compliance Directive Notice, Application Guidelines Dialog, Admission Requirements (SSCE, documents, fee, JAMB)

### Community 55 - "dependencies"
Cohesion: 0.07
Nodes (30): dependencies, @angular/animations@^19.0.0, @angular/common@^19.0.0, @angular/compiler@^19.0.0, @angular/core@^19.0.0, @angular/forms@^19.0.0, @angular/platform-browser@^19.0.0, @angular/platform-browser-dynamic@^19.0.0 (+22 more)

### Community 57 - "App Data Table Component"
Cohesion: 0.40
Nodes (4): Payment Table Columns, App Data Table Component, Sortable Column Headers, Loading and Empty State Messaging

### Community 58 - "returning-flow.service.ts"
Cohesion: 0.15
Nodes (15): RETURNING_PAYMENTS_ROUTE, RETURNING_PROFILE_TOAST_SUMMARY, RETURNING_STUDENT_FAILED_GRADE, RETURNING_STUDENT_PAYMENT_LABEL, RETURNING_STUDENT_PROFILE_MESSAGE, RETURNING_STUDENT_STATUS_LABEL, CgpaThreshold, CourseReviewState (+7 more)

### Community 60 - "ProfileSectionCardComponent"
Cohesion: 0.23
Nodes (3): ProfileField, ProfileSectionCardComponent, formatDateOfBirth()

### Community 61 - "returning-student.routes.ts"
Cohesion: 0.13
Nodes (3): ReturningCgpaTrackerComponent, ReturningDashboardComponent, ReturningResultsComponent

### Community 63 - "student-profile.types.ts"
Cohesion: 0.21
Nodes (10): EMAIL_ADDRESS_PATTERN, NON_ALPHANUMERIC_PATTERN, PROFILE_FIELD_INPUT_TYPE, PROFILE_SECTION_CARD_LABEL, STUDENT_PROFILE_VALIDATION_MESSAGE, ProfileFieldErrors, ProfileFieldInputType, ProfileFieldOptions (+2 more)

### Community 64 - "Payment History Template"
Cohesion: 0.29
Nodes (6): Payment History Template, Quick Actions Navigation, App Filter Select Component, App Pagination Component, Page Size Control, App Search Input Component

### Community 65 - "CONSMMEF Institutional Seal (favicon-sized crest)"
Cohesion: 0.36
Nodes (10): Crest Iconography: Lamp of Nursing, Crescent, Circular Motto Band, CONSMMEF Institutional Seal (favicon-sized crest), Browser Tab / App Icon Identity Slot, Purple Abstract Loop Favicon Mark, SVG Pattern Fill Wrapping a Base64 PNG (not true vector art), Wide Horizontal Logo Wordmark (SVG-wrapped raster, 1358x311), Brand Palette: Magenta Wordmark, Cyan Subtitle, Red-Blue Shield, Institution Identity: College of Nursing Sciences, Muslim Medical Foundation (+2 more)

### Community 66 - "production"
Cohesion: 0.22
Nodes (9): serve, production, budgets, buildTarget, fileReplacements, outputHashing, builder, configurations (+1 more)

### Community 67 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, format, lint, lint:fix, ng, start, test (+1 more)

### Community 68 - ".prettierrc.json"
Cohesion: 0.22
Nodes (8): bracketSameLine, overrides, printWidth, semi, singleQuote, tabWidth, trailingComma, useTabs

### Community 69 - "student-profile.constants.ts"
Cohesion: 0.15
Nodes (24): ADDRESS_FIELDS, NEXT_OF_KIN_FIELDS, NEXT_OF_KIN_TITLE_OPTIONS, OPTION_PUNCTUATION_PATTERN, PERSONAL_CONTACT_FIELDS, STUDENT_MINIMUM_AGE_YEARS, STUDENT_PROFILE_DATE_OF_BIRTH_FORMAT, STUDENT_PROFILE_DISABILITY_LABEL (+16 more)

### Community 71 - "sign-up.component.ts"
Cohesion: 0.20
Nodes (4): AppFloatingConfigurator, Access, Error, Logout

### Community 72 - "Legacy Applicant Dashboard Template"
Cohesion: 0.33
Nodes (6): Pending Payment Flow Component, Dashboard Template, Application Progress Widget, Sidebar Component, Topbar Component, Legacy Applicant Dashboard Template

### Community 74 - "build"
Cohesion: 0.25
Nodes (8): build, builder, configurations, defaultConfiguration, staging, buildTarget, fileReplacements, outputHashing

### Community 75 - "consmeff"
Cohesion: 0.25
Nodes (8): prefix, projectType, root, schematics, sourceRoot, consmeff, style, @schematics/angular:component

### Community 76 - "consmeff-login.component.ts"
Cohesion: 0.13
Nodes (9): SKIP_ERROR_TOAST, ConsmeffLoginComponent, buildErrorSummary(), collectMessages(), collectMessagesRecursively(), errorInterceptor(), extractHttpErrorMessage(), extractObjectMessage() (+1 more)

### Community 77 - "registered-courses.ts"
Cohesion: 0.14
Nodes (10): RegisteredCourse, AdmittedCoursesComponent, downloadCourseSlipFile(), FIRST_SEMESTER_MARKERS, formatRegisteredCourseLine(), isFirstSemesterRegisteredCourse(), isSecondSemesterRegisteredCourse(), matchesSemester() (+2 more)

### Community 78 - "NavigationAccessService"
Cohesion: 0.14
Nodes (3): AppMenu, NavigationAccessService, PermissionService

### Community 80 - "Country Flag Sprite Sheet (flags_responsive.png)"
Cohesion: 0.36
Nodes (8): Country Flag Sprite Sheet (flags_responsive.png), Vertical CSS Sprite Tiling Scheme (44px wide, ~30px rows), PrimeNG Demo/Showcase Asset (assets/demo), Public Landing Page Hero Carousel, Carousel Slide 1 - Nursing Students in Blue Scrubs, Student Cohort Identity and Clinical Training Theme, Carousel Slide 2 - Campus Building Exterior with Nigerian Flag, Nigerian Institution Branding and Campus Facility Identity

### Community 81 - "angular.json"
Cohesion: 0.29
Nodes (6): cli, analytics, newProjectRoot, projects, $schema, version

### Community 82 - "development"
Cohesion: 0.29
Nodes (7): development, aot, buildTarget, namedChunks, optimization, outputHashing, sourceMap

### Community 83 - "devDependencies"
Cohesion: 0.08
Nodes (25): devDependencies, @angular/cli@^21.2.11, @angular-devkit/build-angular@^19.0.6, @angular-eslint/eslint-plugin@^19.8.1, autoprefixer@^10.4.20, eslint-config-airbnb-base@^15.0.0, jasmine-core@~5.4.0, karma@~6.4.0 (+17 more)

### Community 84 - "payment-format.ts"
Cohesion: 0.17
Nodes (11): displayPaymentValue(), FAILED_STATUS_KEYWORDS, formatPaymentCurrency(), formatPaymentDate(), formatPaymentDateTime(), isSuccessfulPaymentStatus(), matchesAnyKeyword(), parsePaymentDate() (+3 more)

### Community 85 - "RegistrantData"
Cohesion: 0.33
Nodes (4): ApplicationStatusKey, getApplicationStatusDefinition(), normalizeApplicationStatusKey(), RegistrantData

### Community 87 - "exeat-application-dialog.component.ts"
Cohesion: 0.26
Nodes (4): ExeatApplicationDraft, ExeatApplicationDialogComponent, isReturnAfterDeparture(), toIsoDateTime()

### Community 88 - "Payment Row Template"
Cohesion: 0.22
Nodes (8): ActivPulse Spectra Branding Link, App Footer Template, Technical Support Message, Admission Form Template, Registration Complete Dialog, Payment Row Template, Receipt Download Action, App Button Component

### Community 89 - "returning-payment.component.ts"
Cohesion: 0.12
Nodes (18): ACCEPTANCE_PAYMENT_SYNC_CONFIG, ADMITTED_PAYMENT_ROUTES, PAYMENT_REFERENCE_QUERY_PARAMS, INSTALLMENT_PLURAL_MAPPING, PAYMENT_PLURAL_MAPPING, PAYMENT_RECEIPT_KEYS, PAYMENT_STATUS_CLASS, PAYMENT_TABLE_COLUMNS (+10 more)

### Community 90 - "qr-code-reed-solomon.ts"
Cohesion: 0.33
Nodes (7): QR_GALOIS_FIELD, buildGeneratorPolynomial(), computeErrorCorrectionCodewords(), exponentTable, logarithmTable, multiplyInGaloisField(), multiplyPolynomials()

### Community 91 - "Sidebar Navigation Template"
Cohesion: 0.40
Nodes (5): Sidebar Navigation Template, Dark Mode Theme Toggle, Topbar Sidebar Toggle Control, Topbar Template, Application HTML Shell (app-root)

### Community 92 - "architect"
Cohesion: 0.40
Nodes (5): extract-i18n, test, architect, builder, builder

### Community 94 - "ReturningHostelComponent"
Cohesion: 0.14
Nodes (8): ReallocationRequest, ReturningHostelComponent, describeBedLocation(), describePreferredPlace(), isCancellableReallocation(), joinLocationParts(), resolveReallocationStatusBadge(), resolveHttpErrorMessage()

### Community 95 - "auth-session.store.ts"
Cohesion: 0.13
Nodes (15): jwt-decode@^4.0.0, jwt-decode, ALL_ROLES, RoleId, UserToken, AuthSessionCookieState, AuthSessionState, buildPortalSessionPatch() (+7 more)

### Community 96 - "@angular/common"
Cohesion: 0.21
Nodes (5): @angular/common, @angular/forms, primeng, FilterSelectComponent, SearchInputComponent

### Community 99 - "MIT License (Sakai template)"
Cohesion: 0.50
Nodes (3): MIT License (Sakai template), PrimeTek (copyright holder), Sakai19 Angular Project

### Community 100 - "package.json"
Cohesion: 0.12
Nodes (15): tslib@^2.3.0, @angular-eslint/eslint-plugin-template@^19.8.1, @angular-eslint/template-parser@^19.8.1, karma-jasmine@~5.1.0, karma-jasmine-html-reporter@~2.1.0, tailwindcss@^3.4.17, name, private (+7 more)

### Community 101 - "Department"
Cohesion: 0.47
Nodes (3): Datum, Department, programSelectionOption

### Community 106 - "Registration Form (regForm)"
Cohesion: 0.29
Nodes (5): Personal Details Step Component, New Password Reset Form, Applicant Identity Fields, Registration Form (regForm), New Account Registration Template

### Community 107 - "student-dashboard.dto.ts"
Cohesion: 0.33
Nodes (3): StudentDashboardAnnouncement, StudentDashboardCoursesInfo, StudentDashboardFeeInfo

### Community 108 - "application.service.ts"
Cohesion: 0.11
Nodes (17): PAYMENT_PAGE_CONFIG, AcceptanceFee, AvailableCourse, AvailableCoursesResponse, CourseInfo, flattenRegisteredCoursesResponse(), RegisterCoursesPayload, RegisteredCoursesResponse (+9 more)

### Community 110 - "AuthSessionStore"
Cohesion: 0.13
Nodes (17): AUTH_RETURN_URL_BLOCKED_PREFIX, AUTH_RETURN_URL_QUERY_PARAM, PENDING_VERIFICATION_REDIRECT_REASON, TECHNICAL_SUPPORT_MESSAGE, ProfileFailResponse, ProfilePayload, ProfileSuccessResponse, validationCheckDTO (+9 more)

### Community 112 - "application/payment.data.ts"
Cohesion: 0.33
Nodes (3): PaymentHistoryItem, PaymentReceiptVerification, PaymentStatus

### Community 115 - "QrCodeComponent"
Cohesion: 0.33
Nodes (5): Behaviour when the value cannot be encoded, Capacity, First consumer, QrCodeComponent, Usage

### Community 116 - "buildProfileSectionPayload"
Cohesion: 0.60
Nodes (5): buildAddressPayload(), buildGuardianPayload(), buildProfileSectionPayload(), composeAddressLine(), prunePayload()

### Community 123 - "application-status.constants.ts"
Cohesion: 0.16
Nodes (13): APPLICATION_STATUS_DEFINITIONS, APPLICATION_STATUS_DESCRIPTIONS, APPLICATION_STATUS_LABELS, APPLICATION_STATUS_OPTIONS, APPLICATION_STATUS_ORDER, APPLICATION_STATUS_TONES, ApplicationStatusDefinition, ApplicationStatusOption (+5 more)

### Community 124 - "StudentSingleData"
Cohesion: 0.11
Nodes (12): Behaviour, Inputs, ProfileSectionCardComponent, StudentProfileDetailsComponent, Usage, ProfileSaveResult, ProfileSectionDraft, StudentSingleData (+4 more)

### Community 149 - "name-format.ts"
Cohesion: 0.38
Nodes (9): buildStudentDisplayName(), composeDisplayName(), formatStructuredName(), normalizeDisplayName(), normalizeNamePart(), splitDisplayName(), StructuredNameInput, StructuredNameParts (+1 more)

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
- **21 isolated node(s):** `PrimeTek (copyright holder)`, `Admission Document Verification`, `Returning Student Quick Tasks Hub`, `Mandatory and Optional Fee Catalog`, `ActivPulse Spectra Branding Link` (+16 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 548 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **51 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `@angular/core` to `LayoutService`, `DataTableComponent`, `programComponent`, `AdmittedFlowService`, `admissionform.component.ts`, `pending-payment-flow.component.ts`, `dashboard.service.ts`, `app.config.ts`, `qr-code.encoder.ts`, `payment-receipt.component.ts`, `UserPortalService`, `hostel.constants.ts`, `application.service.ts`, `academichistory.component.ts`, `AppConfigService`, `app.routes.ts`, `hostel.types.ts`, `payment-workflow.service.ts`, `JwtService`, `PaginationComponent`, `dependencies`, `returning-flow.service.ts`, `returning-student.routes.ts`, `student-profile.types.ts`, `student-profile.constants.ts`, `sign-up.component.ts`, `consmeff-login.component.ts`, `registered-courses.ts`, `returning-payment.component.ts`, `auth-session.store.ts`, `@angular/common`, `DesignerService`, `package.json`, `ApplicationGuidelineModalComponent`, `application.service.ts`, `AuthSessionStore`, `application-status.constants.ts`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **What connects `PrimeTek (copyright holder)`, `Admission Document Verification`, `Returning Student Quick Tasks Hub` to the rest of the system?**
  _21 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ReturningFlowService` be split into smaller, more focused modules?**
  _Cohesion score 0.09446693657219973 - nodes in this community are weakly interconnected._
- **Why does `@angular/common` connect `@angular/common` to `LayoutService`, `DataTableComponent`, `AdmittedFlowService`, `admissionform.component.ts`, `pending-payment-flow.component.ts`, `dashboard.service.ts`, `app.config.ts`, `qr-code.encoder.ts`, `UserPortalService`, `hostel.constants.ts`, `application.service.ts`, `academichistory.component.ts`, `AppConfigService`, `@angular/core`, `app.routes.ts`, `resolveHttpErrorMessage`, `hostel.types.ts`, `PaginationComponent`, `dependencies`, `returning-flow.service.ts`, `returning-student.routes.ts`, `consmeff-login.component.ts`, `registered-courses.ts`, `returning-payment.component.ts`, `package.json`, `ApplicationGuidelineModalComponent`, `application.service.ts`, `AuthSessionStore`, `application-status.constants.ts`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `LayoutService` be split into smaller, more focused modules?**
  _Cohesion score 0.08076923076923077 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Edit Lock Policy` and `App Status Indicator Component`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Sidebar Navigation Template` and `Application HTML Shell (app-root)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._