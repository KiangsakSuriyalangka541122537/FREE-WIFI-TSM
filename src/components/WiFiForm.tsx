/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  CreditCard, 
  Smartphone, 
  Check, 
  AlertCircle,
  ChevronDown,
  ChevronUp,
  FileText
} from 'lucide-react';
import { WifiRegistrationData, ValidationErrors } from '../types';
import WiFiTerms from './WiFiTerms';

interface WiFiFormProps {
  language: 'th' | 'en';
  onLanguageChange: (lang: 'th' | 'en') => void;
  onSubmit: (data: WifiRegistrationData) => void;
}

export default function WiFiForm({ language, onLanguageChange, onSubmit }: WiFiFormProps) {
  const [fullName, setFullName] = useState('');
  const [citizenId, setCitizenId] = useState('');
  const [phone, setPhone] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false); // default collapsed as requested
  const [hasInvalidCitizenChar, setHasInvalidCitizenChar] = useState(false);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isThai = language === 'th';
  const hasInvalidNameChar = /[^A-Za-z\u0E00-\u0E7F\s]/.test(fullName);

  // Real-time formatter for Thai National ID: X-XXXX-XXXXX-XX-X
  const formatCitizenId = (val: string) => {
    const raw = val.replace(/\D/g, '').substring(0, 13);
    let formatted = '';
    if (raw.length > 0) formatted += raw.substring(0, 1);
    if (raw.length > 1) formatted += '-' + raw.substring(1, 5);
    if (raw.length > 5) formatted += '-' + raw.substring(5, 10);
    if (raw.length > 10) formatted += '-' + raw.substring(10, 12);
    if (raw.length > 12) formatted += '-' + raw.substring(12, 13);
    return { raw, formatted };
  };

  // Real-time formatter for Thai Phone Number: support both 9-digit (0X-XXX-XXXX) and 10-digit (0XX-XXX-XXXX)
  const formatPhoneNumber = (val: string) => {
    const rawNoDigits = val.replace(/\D/g, '');
    const isMobile = rawNoDigits.length > 1 && /^[689]/.test(rawNoDigits.charAt(1));
    const maxLen = isMobile ? 10 : 9;
    const raw = rawNoDigits.substring(0, maxLen);
    
    let formatted = '';
    if (isMobile) {
      if (raw.length > 0) formatted += raw.substring(0, 3);
      if (raw.length > 3) formatted += '-' + raw.substring(3, 6);
      if (raw.length > 6) formatted += '-' + raw.substring(6, 10);
    } else {
      if (raw.length > 0) formatted += raw.substring(0, 2);
      if (raw.length > 2) formatted += '-' + raw.substring(2, 5);
      if (raw.length > 5) formatted += '-' + raw.substring(5, 9);
    }
    return { raw, formatted };
  };

  const handleCitizenIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const hasNonDigits = /[^0-9\-\s]/.test(inputValue);
    
    if (hasNonDigits) {
      setHasInvalidCitizenChar(true);
    } else {
      setHasInvalidCitizenChar(false);
    }

    const { formatted } = formatCitizenId(inputValue);
    setCitizenId(formatted);
    if (errors.citizenId) {
      setErrors(prev => ({ ...prev, citizenId: undefined }));
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { formatted } = formatPhoneNumber(e.target.value);
    setPhone(formatted);
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: undefined }));
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFullName(e.target.value);
    if (errors.fullName) {
      setErrors(prev => ({ ...prev, fullName: undefined }));
    }
  };

  // Mathematical checksum validator for Thai National ID (13 Digits)
  const validateThaiCitizenId = (id: string): boolean => {
    const cleanId = id.replace(/\D/g, '');
    if (cleanId.length !== 13) return false;
    if (cleanId.charAt(0) === '0') return false;

    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += parseInt(cleanId.charAt(i)) * (13 - i);
    }
    const checkSumResult = (11 - (sum % 11)) % 10;
    return checkSumResult === parseInt(cleanId.charAt(12));
  };

  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      newErrors.fullName = isThai 
        ? 'กรุณากรอกชื่อและนามสกุลจริง' 
        : 'Please enter your official full name';
    } else if (/[^A-Za-z\u0E00-\u0E7F\s]/.test(trimmedName)) {
      newErrors.fullName = isThai 
        ? 'จำเป็นต้องพิมพ์ตัวอักษรภาษาไทยหรือภาษาอังกฤษ' 
        : 'Please enter Thai or English characters';
    } else {
      const parts = trimmedName.split(/\s+/);
      if (parts.length < 2) {
        newErrors.fullName = isThai 
          ? 'กรุณากรอกทั้งชื่อและนามสกุลจริงยศเว้นวรรค' 
          : 'Please enter both your name and surname';
      }
    }

    const rawCitizenId = citizenId.replace(/\D/g, '');
    if (!rawCitizenId) {
      newErrors.citizenId = isThai 
        ? 'กรุณากรอกเลขประจำตัวประชาชน 13 หลัก' 
        : 'Please enter your 13-digit Citizen ID';
    } else if (rawCitizenId.length !== 13 || !validateThaiCitizenId(rawCitizenId)) {
      newErrors.citizenId = isThai 
        ? 'หมายเลขบัตรประชาชน 13 หลักไม่ถูกต้อง' 
        : 'Invalid 13-digit Thai Citizen ID';
    }

    const rawPhone = phone.replace(/\D/g, '');
    const isMobilePrefix = rawPhone.length > 1 && /^[689]/.test(rawPhone.charAt(1));
    const expectedPhoneLength = isMobilePrefix ? 10 : 9;

    if (!rawPhone) {
      newErrors.phone = isThai 
        ? (isMobilePrefix ? 'กรุณากรอกด้วยเบอร์โทร 10 หลักเท่านั้น' : 'กรุณากรอกด้วยเบอร์โทร 9 หลักเท่านั้น')
        : (isMobilePrefix ? 'Phone number must be exactly 10 digits' : 'Phone number must be exactly 9 digits');
    } else if (rawPhone.length !== expectedPhoneLength) {
      newErrors.phone = isThai 
        ? (isMobilePrefix ? 'กรุณากรอกด้วยเบอร์โทร 10 หลักเท่านั้น' : 'กรุณากรอกด้วยเบอร์โทร 9 หลักเท่านั้น')
        : (isMobilePrefix ? 'Phone number must be exactly 10 digits' : 'Phone number must be exactly 9 digits');
    }

    if (!acceptedTerms) {
      newErrors.acceptedTerms = isThai 
        ? 'กรุณากดยินยอมรับข้อตกลงเพื่อใช้งานสัญญาณไร้สาย' 
        : 'Please acknowledge and accept the WiFi terms of service';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        onSubmit({
          fullName: fullName.trim(),
          citizenId: citizenId.replace(/\D/g, ''),
          phone: phone.replace(/\D/g, ''),
          acceptedTerms,
          userType: 'patient',
          selectedLanguage: language
        });
      }, 1250);
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
      
      {/* 1. Full Name Input with ultra clean borders */}
      <div className="space-y-2">
        <label htmlFor="fullname" className="text-xs font-semibold tracking-wider text-slate-600 block uppercase">
          {isThai ? 'ชื่อ - นามสกุล' : 'Full Name - Surname'}
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <User className="w-4 h-4" />
          </div>
          <input
            id="fullname"
            type="text"
            placeholder={isThai ? 'กรอกชื่อ นามสกุลจริง' : 'Enter your full name'}
            value={fullName}
            onChange={handleNameChange}
            disabled={isSubmitting}
            className={`w-full pl-10 pr-4 py-3 rounded-xl text-slate-900 text-sm glass-input font-medium focus:outline-none placeholder-slate-400/80 transition-all ${
              errors.fullName ? 'border-red-300 bg-red-50/10 focus:border-red-400' : 'border-slate-200'
            }`}
          />
          {fullName.trim().split(/\s+/).length >= 2 && !errors.fullName && !hasInvalidNameChar && (
            <div className="absolute inset-y-0 right-3.5 flex items-center text-emerald-500 pointer-events-none">
              <Check className="w-4 h-4" />
            </div>
          )}
        </div>
        <AnimatePresence>
          {hasInvalidNameChar && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-[10px] min-[370px]:text-[11px] text-red-500 font-semibold flex items-center gap-1.5 mt-1.5 whitespace-nowrap overflow-hidden md:whitespace-normal md:text-xs"
            >
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0 animate-pulse"></span>
              {isThai ? 'จำเป็นต้องพิมพ์ตัวอักษรภาษาไทยหรือภาษาอังกฤษ' : 'Please enter Thai or English characters'}
            </motion.p>
          )}
        </AnimatePresence>
        {errors.fullName && !hasInvalidNameChar && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 font-medium flex items-center gap-1 mt-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
          </motion.p>
        )}
      </div>

      {/* 2. Citizen ID Input with monospaced style */}
      <div className="space-y-2">
        <label htmlFor="citizenid" className="text-xs font-semibold tracking-wider text-slate-600 block uppercase">
          {isThai ? 'หมายเลขบัตรประชาชน' : 'Citizen ID Number'}
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <CreditCard className="w-4 h-4" />
          </div>
          <input
            id="citizenid"
            type="text"
            maxLength={17}
            placeholder={isThai ? 'x-xxxx-xxxxx-xx-x' : '1-2345-67890-12-3'}
            value={citizenId}
            onChange={handleCitizenIdChange}
            disabled={isSubmitting}
            className={`w-full pl-10 pr-4 py-3 rounded-xl text-slate-900 text-sm font-mono glass-input font-medium focus:outline-none placeholder-slate-400/80 transition-all tracking-wide ${
              (errors.citizenId || hasInvalidCitizenChar) ? 'border-red-300 bg-red-50/10 focus:border-red-400' : 'border-slate-200'
            }`}
          />
          {citizenId.replace(/\D/g, '').length === 13 && validateThaiCitizenId(citizenId) && !hasInvalidCitizenChar && (
            <div className="absolute inset-y-0 right-3.5 flex items-center text-emerald-500 pointer-events-none">
              <Check className="w-4 h-4" />
            </div>
          )}
        </div>
        <AnimatePresence>
          {hasInvalidCitizenChar && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-[10px] min-[370px]:text-[11px] text-red-500 font-semibold flex items-center gap-1.5 mt-1.5 whitespace-nowrap overflow-hidden md:whitespace-normal md:text-xs"
            >
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0 animate-pulse"></span>
              {isThai ? 'จำเป็นต้องพิมพ์ตัวเลขเท่านั้น' : 'Please enter numbers only'}
            </motion.p>
          )}
        </AnimatePresence>
        {errors.citizenId && !hasInvalidCitizenChar && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 font-medium flex items-center gap-1 mt-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.citizenId}
          </motion.p>
        )}
      </div>

      {/* 3. Phone Number */}
      <div className="space-y-2">
        <label htmlFor="phone" className="text-xs font-semibold tracking-wider text-slate-600 block uppercase">
          {isThai ? 'เบอร์โทรศัพท์' : 'Mobile Number'}
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Smartphone className="w-4 h-4" />
          </div>
          <input
            id="phone"
            type="tel"
            maxLength={12}
            placeholder={isThai ? 'เช่น 081-234-5678' : 'e.g. 081-234-5678'}
            value={phone}
            onChange={handlePhoneChange}
            disabled={isSubmitting}
            className={`w-full pl-10 pr-4 py-3 rounded-xl text-slate-900 text-sm font-mono glass-input font-medium focus:outline-none placeholder-slate-400/80 transition-all tracking-wide ${
              errors.phone ? 'border-red-300 bg-red-50/10 focus:border-red-400' : 'border-slate-200'
            }`}
          />
          {((phone.replace(/\D/g, '').length === 9 && !/^[689]/.test(phone.replace(/\D/g, '').charAt(1))) || 
            (phone.replace(/\D/g, '').length === 10 && /^[689]/.test(phone.replace(/\D/g, '').charAt(1)))) && (
            <div className="absolute inset-y-0 right-3.5 flex items-center text-emerald-500 pointer-events-none">
              <Check className="w-4 h-4" />
            </div>
          )}
        </div>
        {errors.phone && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-red-500 font-medium flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
          </motion.p>
        )}
      </div>

      {/* 4. Elegant Minimalistic Terms Agreement Box with Beautiful Expand Accordion */}
      <div className="rounded-2xl bg-white/40 border border-slate-200/50 overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setShowTerms(!showTerms)}
          className="w-full flex items-center justify-between p-3.5 hover:bg-white/50 transition cursor-pointer select-none"
        >
          <div className="flex items-center gap-2 text-slate-700 font-medium text-xs">
            <FileText className="w-4 h-4 text-blue-500" />
            <span>{isThai ? 'เงื่อนไขและข้อตกลงการใช้บริการไวไฟ' : 'Terms & Conditions of Wi-Fi'}</span>
          </div>
          {showTerms ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        <AnimatePresence>
          {showTerms && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-slate-100"
            >
              <div className="p-4 bg-slate-50/50">
                <WiFiTerms language={language} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clear Agree Checkbox Action */}
        <div className="p-3.5 bg-white/70 flex items-start gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => {
              if (isSubmitting) return;
              setAcceptedTerms(!acceptedTerms);
              if (errors.acceptedTerms) setErrors(prev => ({ ...prev, acceptedTerms: undefined }));
            }}
            className={`w-5 h-5 rounded-md border flex items-center justify-center transition shrink-0 mt-0.5 cursor-pointer ${
              acceptedTerms 
                ? 'bg-blue-600 border-blue-600 text-white' 
                : 'bg-white border-slate-300 hover:border-slate-400'
            }`}
          >
            {acceptedTerms && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>
          <label 
            className="text-xs text-slate-650 leading-relaxed font-semibold text-slate-755 cursor-pointer select-none"
            onClick={() => {
              if (isSubmitting) return;
              setAcceptedTerms(!acceptedTerms);
              if (errors.acceptedTerms) setErrors(prev => ({ ...prev, acceptedTerms: undefined }));
            }}
          >
            {isThai 
              ? 'ฉันยอมรับเงื่อนไขการให้บริการเครือข่าย พ.ร.บ. คอมพิวเตอร์ และ ยินยอมตามกฎหมายคุ้มครองข้อมูลส่วนบุคคล (PDPA)' 
              : 'I recognize and agree to the Wi-Fi computer logs rules & PDPA privacy authorizations.'}
          </label>
        </div>

        {errors.acceptedTerms && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-3.5 pb-3.5 bg-white/70">
            <p className="text-xs text-red-500 font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.acceptedTerms}
            </p>
          </motion.div>
        )}
      </div>

      {/* 5. Gold & Radiant Glassy Submit button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-3.5 px-4 rounded-xl text-sm font-semibold tracking-wider text-white shadow-lg transition-all duration-300 relative overflow-hidden flex items-center justify-center gap-2 cursor-pointer ${
          isSubmitting 
            ? 'bg-blue-300 cursor-not-allowed shadow-none' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-750 hover:to-indigo-700 shadow-blue-600/10 hover:shadow-xl hover:shadow-blue-600/15'
        }`}
      >
        {isSubmitting ? (
          <>
            <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin"></div>
            <span>{isThai ? 'กำลังจับคู่เครือข่ายและลงทะเบียน...' : 'Connecting securely to database...'}</span>
          </>
        ) : (
          <span>{isThai ? 'ตกลงและลงทะเบียนไวไฟ' : 'SUBMIT & REQUEST ACCESS'}</span>
        )}
      </button>

    </form>
  );
}
