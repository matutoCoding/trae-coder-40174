export type UrgencyLevel = 'urgent' | 'warning' | 'observation';

export type CallResult = 
  | 'appointed' 
  | 'delivery' 
  | 'expired' 
  | 'family' 
  | 'refused';

export interface Member {
  id: string;
  name: string;
  ageGroup: string;
  phone: string;
  urgencyLevel: UrgencyLevel;
  urgencyText: string;
  regularMedicines: string[];
  lastStore: string;
  lastPurchaseDate: string;
  estimatedEndDate: string;
  openingScript: string;
  precautions: string[];
  address?: string;
}

export interface FollowRecord {
  id: string;
  memberId: string;
  memberName: string;
  result: CallResult;
  resultText: string;
  followTime: string;
  note?: string;
  deliveryInfo?: DeliveryInfo;
}

export interface DeliveryInfo {
  address: string;
  receiveTime: string;
  needPharmacistReview: boolean;
}
