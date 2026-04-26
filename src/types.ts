
export enum FlowStep {
  WELCOME = 'welcome',
  SELECTION = 'selection',
  AUTH_CCCD = 'auth_cccd',
  AUTH_INFO = 'auth_info',
  VALIDATING = 'validating',
  VALIDATION_RESULT = 'validation_result',
  CONSENT = 'consent',
  OTP = 'otp',
  SUCCESS = 'success',
  ERROR = 'error',
  LANDING_PAGE = 'landing_page',
  NEWS_DETAIL = 'news_detail'
}

export type AuthType = 'existing' | 'new' | null;

export interface ShareholderInfo {
  cccd?: string;
  phone?: string;
  email?: string;
  fullName?: string;
  birthDate?: string;
}

export interface ValidationStatus {
  isValid: boolean;
  message: string;
}
