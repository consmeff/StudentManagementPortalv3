import {
  CANCELLABLE_EXEAT_STAGES,
  EMPTY_VALUE_PLACEHOLDER,
  EXEAT_STAGE_BADGES,
  REALLOCATION_STATUS,
  REALLOCATION_STATUS_BADGES,
  UNKNOWN_STATUS_BADGE
} from '../constants/hostel.constants';
import { BedLocation, Exeat, ExeatStage, ReallocationRequest, ReallocationStatus, StatusBadge } from '../constants/hostel.types';

const LOCATION_SEPARATOR = ' • ';

export function resolveExeatStageBadge(stage: ExeatStage): StatusBadge {
  return EXEAT_STAGE_BADGES[stage] ?? UNKNOWN_STATUS_BADGE;
}

export function resolveReallocationStatusBadge(status: ReallocationStatus): StatusBadge {
  return REALLOCATION_STATUS_BADGES[status] ?? UNKNOWN_STATUS_BADGE;
}

export function describeBedLocation(location: BedLocation | null): string {
  if (!location) {
    return EMPTY_VALUE_PLACEHOLDER;
  }
  return joinLocationParts(location.hostel_name, location.room_number, location.bed_number);
}

export function describePreferredPlace(request: ReallocationRequest): string {
  const description = joinLocationParts(request.hostel?.name ?? null, request.room_number, request.bed_number);
  return description || EMPTY_VALUE_PLACEHOLDER;
}

export function isCancellableReallocation(request: ReallocationRequest): boolean {
  return request.status === REALLOCATION_STATUS.pending;
}

export function isCancellableExeat(exeat: Exeat): boolean {
  return CANCELLABLE_EXEAT_STAGES.includes(exeat.stage);
}

export function toIsoDateTime(localDateTime: string): string {
  return new Date(localDateTime).toISOString();
}

export function isReturnAfterDeparture(departAt: string, returnAt: string): boolean {
  return new Date(returnAt).getTime() > new Date(departAt).getTime();
}

function joinLocationParts(hostelName: string | null, roomNumber: string | null, bedNumber: string | null): string {
  const parts = [
    hostelName,
    roomNumber ? `Room ${roomNumber}` : null,
    bedNumber ? `Bed ${bedNumber}` : null
  ];
  return parts.filter((part): part is string => !!part).join(LOCATION_SEPARATOR);
}
