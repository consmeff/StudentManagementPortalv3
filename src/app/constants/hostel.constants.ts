import type { ExeatStage, ExeatType, ReallocationStatus, SelectOption, StatusBadge } from './hostel.types';

export const HOSTEL_API_PATHS = {
  hostels: '/api/v1/hostels',
  rooms: '/api/v1/hostels/rooms',
  beds: '/api/v1/hostels/beds',
  studentAllocation: '/api/v1/hostels/students/allocation',
  reallocationRequests: '/api/v1/hostels/reallocation-requests',
  exeats: '/api/v1/exeats',
  cancelSuffix: 'cancel'
} as const;

export const HOSTEL_QUERY_PARAMS = {
  page: 'page',
  pageSize: 'page_size',
  status: 'status',
  stage: 'stage',
  hostel: 'hostel',
  room: 'room',
  available: 'available'
} as const;

export const HOSTEL_PAGE_CONFIG = {
  defaultPageNumber: 1,
  exeatPageSize: 10,
  reallocationPageSize: 50,
  pickerPageSize: 200
} as const;

export const HOSTEL_ROUTES = {
  exeatsPath: 'exeats',
  exeatDetailPath: 'exeats/:id',
  exeatIdParam: 'id',
  hostelUrl: '/returning/hostel',
  exeatsUrl: '/returning/exeats'
} as const;

export const REALLOCATION_STATUS = {
  pending: 'pending',
  approved: 'approved',
  rejected: 'rejected',
  cancelled: 'cancelled'
} as const;

export const EXEAT_TYPE = {
  weekend: 'weekend',
  holiday: 'holiday',
  medical: 'medical',
  emergency: 'emergency',
  academic: 'academic',
  other: 'other'
} as const;

export const EXEAT_STAGE = {
  pending: 'pending',
  approved: 'approved',
  out: 'out',
  overdue: 'overdue',
  returned: 'returned',
  expired: 'expired',
  rejected: 'rejected',
  cancelled: 'cancelled'
} as const;

export const CANCELLABLE_EXEAT_STAGES: ReadonlyArray<ExeatStage> = [EXEAT_STAGE.pending, EXEAT_STAGE.approved];

export const EXEAT_TYPE_OPTIONS: ReadonlyArray<SelectOption<ExeatType>> = [
  { label: 'Weekend', value: EXEAT_TYPE.weekend },
  { label: 'Holiday', value: EXEAT_TYPE.holiday },
  { label: 'Medical', value: EXEAT_TYPE.medical },
  { label: 'Emergency', value: EXEAT_TYPE.emergency },
  { label: 'Academic', value: EXEAT_TYPE.academic },
  { label: 'Other', value: EXEAT_TYPE.other }
];

export const EXEAT_STAGE_FILTER_OPTIONS: ReadonlyArray<SelectOption<ExeatStage | null>> = [
  { label: 'All', value: null },
  { label: 'Pending', value: EXEAT_STAGE.pending },
  { label: 'Approved', value: EXEAT_STAGE.approved },
  { label: 'Away', value: EXEAT_STAGE.out },
  { label: 'Overdue', value: EXEAT_STAGE.overdue },
  { label: 'Returned', value: EXEAT_STAGE.returned },
  { label: 'Expired', value: EXEAT_STAGE.expired },
  { label: 'Rejected', value: EXEAT_STAGE.rejected },
  { label: 'Cancelled', value: EXEAT_STAGE.cancelled }
];

export const EXEAT_STAGE_BADGES: Readonly<Record<ExeatStage, StatusBadge>> = {
  pending: { label: 'Pending', tone: 'pending' },
  approved: { label: 'Approved', tone: 'shortlisted' },
  out: { label: 'Away', tone: 'approved' },
  overdue: { label: 'Overdue', tone: 'directive' },
  returned: { label: 'Returned', tone: 'neutral' },
  expired: { label: 'Expired', tone: 'neutral' },
  rejected: { label: 'Rejected', tone: 'neutral' },
  cancelled: { label: 'Cancelled', tone: 'neutral' }
};

export const REALLOCATION_STATUS_BADGES: Readonly<Record<ReallocationStatus, StatusBadge>> = {
  pending: { label: 'Pending', tone: 'pending' },
  approved: { label: 'Approved', tone: 'shortlisted' },
  rejected: { label: 'Rejected', tone: 'directive' },
  cancelled: { label: 'Cancelled', tone: 'neutral' }
};

export const UNKNOWN_STATUS_BADGE: StatusBadge = { label: 'Unknown', tone: 'neutral' };

export const HOSTEL_DATE_FORMATS = {
  dateTime: 'dd MMM yyyy, h:mm a',
  date: 'dd MMM yyyy'
} as const;

export const HOSTEL_TOAST_SUMMARIES = {
  hostel: 'Hostel',
  exeat: 'Exeat'
} as const;

export const HOSTEL_MESSAGES = {
  allocationLoadFailed: 'We could not load your hostel allocation. Please try again.',
  requestsLoadFailed: 'We could not load your move requests.',
  pickerLoadFailed: 'We could not load available rooms and beds.',
  moveRequestSubmitted: 'Your move request has been sent to the hostel office.',
  moveRequestFailed: 'We could not submit your move request.',
  moveRequestCancelled: 'Your move request has been cancelled.',
  moveRequestCancelFailed: 'We could not cancel this move request.',
  moveReasonRequired: 'Tell the hostel office why you want to move.',
  exeatsLoadFailed: 'We could not load your exeats.',
  exeatLoadFailed: 'We could not load this exeat.',
  exeatSubmitted: 'Your exeat application has been submitted.',
  exeatSubmitFailed: 'We could not submit your exeat application.',
  exeatCancelled: 'Your exeat has been cancelled.',
  exeatCancelFailed: 'We could not cancel this exeat.',
  exeatIncomplete: 'Fill in the exeat type, reason, destination, phone number and both dates.',
  exeatReturnBeforeDeparture: 'Return date must be after the departure date.'
} as const;

export const HOSTEL_PAGE_COPY = {
  hostelTitle: 'My hostel',
  hostelSubtitle: 'Your bed space, move requests and exeats.',
  noAllocationTitle: 'No bed assigned yet',
  noAllocationDetail: 'You have not been assigned a bed yet. The hostel office will assign you.',
  requestMove: 'Request a move',
  manageExeats: 'Exeats',
  requestsTitle: 'My move requests',
  noRequests: 'You have not made any move requests.',
  pendingRequestNote: 'You have a pending move request. You can make a new one once it has been reviewed or cancelled.',
  moveDialogTitle: 'Request a move',
  moveDialogIntro: 'The hostel office reviews every request. A preferred room or bed is optional.',
  noPreference: 'No preference',
  exeatsTitle: 'Exeats',
  exeatsSubtitle: 'Apply for permission to sleep away from your hostel and track your applications.',
  applyForExeat: 'Apply for exeat',
  noExeats: 'No exeats found.',
  exeatDialogTitle: 'Apply for exeat',
  exeatDetailTitle: 'Exeat details',
  reviewTitle: 'Review and gate',
  nightsExcusedTitle: 'Nights excused from roll call',
  noNightsExcused: 'No nights are excused for this exeat.',
  backToExeats: 'Back to exeats',
  backToHostel: 'Back to my hostel',
  loading: 'Loading...',
  submitting: 'Submitting...',
  cancelling: 'Cancelling...',
  cancel: 'Cancel',
  close: 'Close',
  submit: 'Submit'
} as const;

export const HOSTEL_DIALOG_STYLE = { width: '560px', maxWidth: '95vw' } as const;

export const EMPTY_VALUE_PLACEHOLDER = '—';
