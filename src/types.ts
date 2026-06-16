/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WifiRegistrationData {
  fullName: string;
  citizenId: string;
  phone: string;
  acceptedTerms: boolean;
  userType: 'patient' | 'visitor' | 'staff';
  selectedLanguage: 'th' | 'en';
}

export interface ValidationErrors {
  fullName?: string;
  citizenId?: string;
  phone?: string;
  acceptedTerms?: string;
}

export interface WifiSession {
  ipAddress: string;
  macAddress: string;
  speedMbps: number;
  durationHours: number;
  expiresAt: string;
  signalStrength: 'excellent' | 'good' | 'fair';
}
