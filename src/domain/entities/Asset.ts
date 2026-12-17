export enum AssetStatus {
  SUBMITTED = 'SUBMITTED',
  RECEIVED = 'RECEIVED',
  TESTING = 'TESTING',
  VALUED = 'VALUED',
  APPROVED = 'APPROVED',
  ACTIVE = 'ACTIVE',
  LISTED = 'LISTED',
  PLEDGED = 'PLEDGED',
  LOCKED = 'LOCKED',
  REJECTED = 'REJECTED'
}

export type AssetType = 'gold' | 'diamond' | 'watch' | 'luxury';

export interface AssetValuationLog {
  id: string;
  assetId: string;
  goldPriceSnapshot: number;
  purityFactor: number;
  valuationAmount: number;
  overrideReason?: string;
  createdBy: string;
  createdAt: Date;
}

export interface Asset {
  id: string; // uuid
  userId: string; // fk
  type: AssetType;
  karat?: number;
  weightGrams?: number;
  serialNumber?: string;
  declaredValue: number;
  officialValuation?: number;
  assayCertificateUrl?: string;
  ncrRegistrationNumber?: string;
  testedBy?: string;
  complianceCheckedBy?: string;
  approvedBy?: string;
  status: AssetStatus;
  lockedByCredit: boolean;
  createdAt: Date;
  updatedAt: Date;
  valuationLogs: AssetValuationLog[]; // domain entity includes logs
}

export interface User {
    id: string;
    name: string;
    role: 'USER' | 'TESTER' | 'COMPLIANCE' | 'ADMIN';
    email: string;
}
