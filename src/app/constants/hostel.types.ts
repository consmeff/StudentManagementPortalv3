import { ApplicationStatusTone } from './application-status.types';
import { EXEAT_STAGE, EXEAT_TYPE, REALLOCATION_STATUS } from './hostel.constants';

export type Gender = 'Male' | 'Female';

export type PaginatedHostelResponse<TItem> = {
  page_size: number;
  current_page: number;
  last_page: number;
  total: number;
  next_page_url: string | null;
  prev_page_url: string | null;
  data: TItem[];
};

export type HostelListQuery = {
  page?: number;
  pageSize?: number;
  status?: string | null;
  stage?: string | null;
};

export type SimpleStudent = {
  id: number;
  matriculation_number: string;
  first_name: string;
  last_name: string;
  other_names: string | null;
  email: string;
};

export type SimpleHostel = {
  id: number;
  name: string;
  gender: Gender | null;
};

export type Hostel = SimpleHostel & {
  number_of_rooms: number;
  total_beds: number;
  occupied_beds: number;
  available_beds: number;
};

export type HostelRoom = {
  id: number;
  hostel: number;
  hostel_name: string;
  room_number: string;
  bed_count: number;
  occupied_beds: number;
  available_beds: number;
};

export type HostelBed = {
  id: number;
  room: number;
  room_number: string;
  bed_number: string;
  is_available: boolean;
  is_occupied: boolean;
};

export type HostelRoomReference = {
  id: number;
  room_number: string;
};

export type HostelBedReference = {
  id: number;
  bed_number: string;
};

export type HostelAllocation = {
  id: number;
  student: SimpleStudent;
  hostel: SimpleHostel;
  room: HostelRoomReference;
  bed: HostelBedReference;
  room_number: string;
  bed_number: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type BedLocation = {
  bed_id: number;
  bed_number: string;
  room_id: number;
  room_number: string;
  hostel_id: number;
  hostel_name: string;
};

export type ReallocationStatus = (typeof REALLOCATION_STATUS)[keyof typeof REALLOCATION_STATUS];

export type ReallocationRequest = {
  id: number;
  student: SimpleStudent;
  current: BedLocation | null;
  hostel: SimpleHostel | null;
  room: HostelRoomReference | null;
  bed: HostelBedReference | null;
  room_number: string | null;
  bed_number: string | null;
  reason: string;
  status: ReallocationStatus;
  review_note: string;
  reviewed_by_name: string | null;
  reviewed_at: string | null;
  allocated: BedLocation | null;
  created_at: string;
  updated_at: string;
};

export type CreateReallocationRequest = {
  reason: string;
  room_id?: number;
  bed_id?: number;
};

export type ExeatType = (typeof EXEAT_TYPE)[keyof typeof EXEAT_TYPE];

export type ExeatStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export type ExeatStage = (typeof EXEAT_STAGE)[keyof typeof EXEAT_STAGE];

export type Exeat = {
  id: number;
  student: SimpleStudent;
  hostel: SimpleHostel;
  exeat_type: ExeatType;
  exeat_type_display: string;
  reason: string;
  destination: string;
  contact_phone: string;
  guardian_name: string;
  guardian_phone: string;
  depart_at: string;
  return_at: string;
  status: ExeatStatus;
  stage: ExeatStage;
  review_note: string;
  reviewed_by_name: string | null;
  reviewed_at: string | null;
  signed_out_at: string | null;
  signed_out_by_name: string | null;
  returned_at: string | null;
  returned_by_name: string | null;
  created_at: string;
  updated_at: string;
  nights_excused?: string[];
};

export type CreateExeat = {
  exeat_type: ExeatType;
  reason: string;
  destination: string;
  contact_phone: string;
  guardian_name?: string;
  guardian_phone?: string;
  depart_at: string;
  return_at: string;
};

export type ExeatApplicationDraft = {
  exeatType: ExeatType | null;
  reason: string;
  destination: string;
  contactPhone: string;
  guardianName: string;
  guardianPhone: string;
  departAt: string;
  returnAt: string;
};

export type MoveRequestDraft = {
  reason: string;
  hostelId: number | null;
  roomId: number | null;
  bedId: number | null;
};

export type StatusBadge = {
  label: string;
  tone: ApplicationStatusTone;
};

export type SelectOption<TValue> = {
  label: string;
  value: TValue;
};
