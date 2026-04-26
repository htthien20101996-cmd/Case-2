
import { FlowStep, ShareholderInfo, ValidationStatus } from '../types';

// Mock database of eligible IDs for demo purposes
const ELIGIBLE_CCCDS = ['123456789', '987654321', '000000000'];

export const mockApi = {
  checkCCCD: async (cccd: string): Promise<boolean> => {
    // Simulate BEP -> USERID check
    await new Promise(resolve => setTimeout(resolve, 800));
    return ELIGIBLE_CCCDS.includes(cccd);
  },

  validateConditions: async (info: ShareholderInfo): Promise<ValidationStatus> => {
    // Simulate call to Data Platform
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In demo, we'll say if phone starts with 09 it's valid, or CCCD is in list
    if (info.cccd && ELIGIBLE_CCCDS.includes(info.cccd)) {
      return { isValid: true, message: 'Cổ đông đủ điều kiện tham dự.' };
    }
    
    if (info.phone && info.phone.startsWith('09')) {
      return { isValid: true, message: 'Cổ đông đủ điều kiện tham dự.' };
    }

    return { 
      isValid: false, 
      message: 'Thông tin của quý khách chưa khớp với danh sách cổ đông sở hữu tại ngày chốt quyền.' 
    };
  },

  requestOTP: async (phone: string): Promise<boolean> => {
    // Simulate OTP service
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`OTP sent to ${phone}`);
    return true;
  },

  verifyOTP: async (otp: string): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return otp === '123456'; // Constant for demo
  },

  syncSystems: async (): Promise<boolean> => {
    // Simulates checking/creating in Homefood, DID, DAccount and Kafka broadcast
    await new Promise(resolve => setTimeout(resolve, 800));
    return true;
  }
};
