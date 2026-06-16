/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Copy, 
  Check, 
  Clock, 
  LogOut,
  Power,
  Wifi
} from 'lucide-react';
import { WifiRegistrationData } from '../types';

interface WiFiSuccessProps {
  registrationData: WifiRegistrationData;
  onDisconnect: () => void;
}

export default function WiFiSuccess({ registrationData, onDisconnect }: WiFiSuccessProps) {
  const [copied, setCopied] = useState(false);
  const [countdown, setCountdown] = useState<string>('23:59:59');

  useEffect(() => {
    let secondsLeft = 24 * 60 * 60 - 1;
    const timer = setInterval(() => {
      if (secondsLeft <= 0) {
        clearInterval(timer);
        return;
      }
      secondsLeft--;
      const hrs = Math.floor(secondsLeft / 3600).toString().padStart(2, '0');
      const mins = Math.floor((secondsLeft % 3600) / 60).toString().padStart(2, '0');
      const secs = (secondsLeft % 60).toString().padStart(2, '0');
      setCountdown(`${hrs}:${mins}:${secs}`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const copyPassword = () => {
    navigator.clipboard.writeText(registrationData.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const isThai = registrationData.selectedLanguage === 'th';

  return (
    <div className="space-y-6 text-center select-none py-4">
      
      {/* 1. Minimalistic Glowing Success Seal */}
      <div className="relative inline-block">
        <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-xl opacity-70 animate-pulse"></div>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 14 }}
          className="relative bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-full p-4.5 mx-auto w-16 h-16 flex items-center justify-center shadow-lg shadow-blue-500/15"
        >
          <CheckCircle2 className="w-8 h-8" />
        </motion.div>
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-bold text-slate-850">
          {isThai ? 'ลงทะเบียนเชื่อมต่อสำเร็จ' : 'Wi-Fi Access Granted'}
        </h3>
        <p className="text-xs text-slate-500">
          {isThai ? 'คุณเข้าใช้งานระบบอินเทอร์เน็ตของโรงพยาบาลได้แล้ว' : 'You are now connected to hospital secure Wi-Fi'}
        </p>
      </div>

      {/* 2. Premium Simplistic Info Box */}
      <div className="rounded-2xl bg-white/50 border border-slate-200/40 p-4.5 text-left space-y-3 shadow-sm">
        <div className="flex justify-between items-center text-[10.5px] font-semibold text-slate-500 uppercase tracking-widest">
          <span>{isThai ? 'รายละเอียดการเชื่อมต่อ' : 'Account Details'}</span>
          <span className="flex items-center gap-1 text-emerald-650 bg-emerald-50 px-2 py-0.5 rounded-full text-[9.5px]">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
            {isThai ? 'เชื่อมต่อแล้ว' : 'Connected'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5 text-xs text-slate-650">
          <div>
            <span className="block text-[10.5px] text-slate-400 font-medium mb-0.5">{isThai ? 'ผู้ลงทะเบียน' : 'Guest'}</span>
            <span className="font-semibold text-slate-800 line-clamp-1">{registrationData.fullName}</span>
          </div>
          <div>
            <span className="block text-[10.5px] text-slate-400 font-medium mb-0.5">{isThai ? 'ชื่อเครือข่าย' : 'SSID'}</span>
            <span className="font-semibold text-blue-600">TaksinHospital-FREE-WIFI</span>
          </div>
        </div>

        {/* Dynamic Key Account Code Copy Widget */}
        <div className="pt-2">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/50 border border-slate-100">
            <div>
              <span className="block text-[9.5px] text-slate-400 font-semibold uppercase tracking-wider">{isThai ? 'ชื่อผู้ใช้ / รหัสผ่าน' : 'WiFi Username & Pass'}</span>
              <span className="text-sm font-mono font-bold text-slate-800">{registrationData.phone}</span>
            </div>
            <button
              onClick={copyPassword}
              type="button"
              className="p-2 rounded-lg hover:bg-white text-blue-600 transition duration-150 flex items-center justify-center border border-transparent hover:border-slate-250 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Session Expiration Simple Block */}
      <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-50/60 border border-slate-150 font-medium text-slate-650 text-xs">
        <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
        <span>{isThai ? 'ระยะเวลาเชื่อมต่อคงเหลือ' : 'Expires in'}:</span>
        <span className="font-mono font-bold text-slate-800">{countdown}</span>
      </div>

      {/* 4. Elegant Clean Disconnect */}
      <div className="pt-2">
        <button
          onClick={onDisconnect}
          type="button"
          className="text-xs text-rose-500 hover:text-rose-600 font-medium inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-rose-50/50 transition cursor-pointer"
        >
          <Power className="w-3.5 h-3.5 text-rose-500" />
          <span>{isThai ? 'ยกเลิกเชื่อมต่อไร้สาย' : 'Disconnect'}</span>
        </button>
      </div>

    </div>
  );
}
