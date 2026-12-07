export type EmployeeStatus =
  | "PROBATION"
  | "ACTIVE"
  | "ON_LEAVE"
  | "SUSPENDED"
  | "TERMINATED"
  | "RESIGNED";

export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";
export type Gender = "MALE" | "FEMALE" | "OTHER" | "PREFER_NOT_TO_SAY";
export type MaritalStatus = "SINGLE" | "MARRIED" | "DIVORCED" | "WIDOWED";
export type AddressType = "PRESENT" | "PERMANENT" | "MAILING";
export type ContactType = "PERSONAL_EMAIL" | "PERSONAL_PHONE" | "LINKEDIN" | "OTHER";
export type DocumentType =
  | "NATIONAL_ID"
  | "PASSPORT"
  | "OFFER_LETTER"
  | "CONTRACT"
  | "CERTIFICATE"
  | "OTHER";

export interface EmployeeSummary {
  id: string;
  userId?: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  fullName: string;
  workEmail: string;
  workPhone?: string;
  status: EmployeeStatus;
  employmentType: EmploymentType;
  hireDate: string;
  branchId?: string;
  branchName?: string;
  departmentId?: string;
  departmentName?: string;
  designationId?: string;
  designationTitle?: string;
  jobPositionId?: string;
  jobPositionTitle?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface EmployeeProfile {
  id: string;
  dateOfBirth?: string;
  gender?: Gender;
  maritalStatus?: MaritalStatus;
  nationality?: string;
  bloodGroup?: string;
  nationalIdNumber?: string;
  passportNumber?: string;
  taxIdNumber?: string;
  avatarUrl?: string;
  avatarS3Key?: string;
  bio?: string;
}

export interface EmployeeAddress {
  id: string;
  addressType: AddressType;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state?: string;
  country: string;
  postalCode?: string;
  isPrimary: boolean;
}

export interface EmployeeContact {
  id: string;
  contactType: ContactType;
  contactValue: string;
  isPrimary: boolean;
}

export interface EmployeeEmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  alternatePhone?: string;
  email?: string;
  address?: string;
  isPrimary: boolean;
}

export interface EmployeeEducation {
  id: string;
  institutionName: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  gradeOrGpa?: string;
  isHighest: boolean;
}

export interface EmployeeExperience {
  id: string;
  companyName: string;
  jobTitle: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
}

export interface EmployeeBankAccount {
  id: string;
  bankName: string;
  branchName?: string;
  accountHolderName: string;
  accountNumber: string;
  routingNumber?: string;
  swiftCode?: string;
  currency: string;
  isPrimary: boolean;
}

export interface EmployeeDocument {
  id: string;
  documentType: DocumentType;
  title: string;
  fileName: string;
  s3Key: string;
  fileUrl?: string;
  mimeType?: string;
  fileSizeBytes?: number;
  issuedDate?: string;
  expiryDate?: string;
  isVerified: boolean;
  createdAt: string;
}

export interface EmployeeDetail extends EmployeeSummary {
  middleName?: string;
  probationEndDate?: string;
  confirmationDate?: string;
  terminationDate?: string;
  terminationReason?: string;
  workLocationId?: string;
  workLocationName?: string;
  reportingManagerId?: string;
  reportingManagerName?: string;
  profile?: EmployeeProfile;
  addresses: EmployeeAddress[];
  contacts: EmployeeContact[];
  emergencyContacts: EmployeeEmergencyContact[];
  educations: EmployeeEducation[];
  experiences: EmployeeExperience[];
  bankAccounts: EmployeeBankAccount[];
  documents: EmployeeDocument[];
}

export interface EmployeeHistory {
  statusHistories: Array<{
    id: string;
    previousStatus?: EmployeeStatus;
    newStatus: EmployeeStatus;
    effectiveDate: string;
    reason?: string;
    createdAt: string;
  }>;
  employmentHistories: Array<{
    id: string;
    eventType: string;
    departmentName?: string;
    designationTitle?: string;
    branchName?: string;
    effectiveDate: string;
    notes?: string;
    createdAt: string;
  }>;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
