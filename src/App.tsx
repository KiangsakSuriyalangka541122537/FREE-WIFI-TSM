/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Languages,
  Wifi
} from 'lucide-react';
import { WifiRegistrationData } from './types';
import WiFiForm from './components/WiFiForm';
import WiFiSuccess from './components/WiFiSuccess';

export default function App() {
  const [language, setLanguage] = useState<'th' | 'en'>('th');
  const [activeStep, setActiveStep] = useState<'form' | 'success'>('form');
  const [registrationData, setRegistrationData] = useState<WifiRegistrationData | null>(null);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'th' ? 'en' : 'th'));
  };

  const handleRegistrationComplete = (data: WifiRegistrationData) => {
    setRegistrationData(data);
    setActiveStep('success');
  };

  const handleDisconnection = () => {
    setRegistrationData(null);
    setActiveStep('form');
  };

  const isThai = language === 'th';

  return (
    <div 
      id="portal-root"
      className="min-h-screen bg-gradient-to-b from-blue-50/80 via-white to-slate-100 font-sans relative overflow-x-hidden flex flex-col justify-between py-8 md:py-12"
    >
      {/* Dynamic ambient soft premium backdrops (Slow moving light orbs) */}
      <div className="absolute top-[-10vw] right-[-10vw] w-[50vw] h-[50vw] rounded-full bg-blue-200/20 blur-[130px] pointer-events-none animate-float-slow"></div>
      <div className="absolute bottom-[-10vw] left-[-15vw] w-[55vw] h-[55vw] rounded-full bg-indigo-100/30 blur-[120px] pointer-events-none animate-float-reverse"></div>
      <div className="absolute top-[30%] left-[20%] w-[30vw] h-[30vw] rounded-full bg-[#E0E7FF]/40 blur-[100px] pointer-events-none animate-float-slow"></div>

      {/* Main Luxury Content Box */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          
          {/* Subtle Logo & Clean Language Switcher */}
          <div className="flex items-center justify-between px-2">
            <div className="flex flex-col items-start opacity-90">
              <div className="flex items-center gap-1.5">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                  <Wifi className="w-4 h-4" />
                </div>
                <span className="font-bold text-[15px] tracking-wider text-slate-900 uppercase">
                  FREE WIFI
                </span>
              </div>
              <span className="text-[10.5px] text-slate-500 font-medium mt-1">
                โรงพยาบาลสมเด็จพระเจ้าตากสินมหาราช
              </span>
            </div>

            <button
              onClick={toggleLanguage}
              type="button"
              className="px-3.5 py-1.5 text-[11px] font-bold text-slate-700 bg-white/70 hover:bg-white border border-slate-200/70 rounded-full flex items-center gap-1.5 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Languages className="w-3 h-3 text-blue-500" />
              <span>{isThai ? 'English' : 'ไทย'}</span>
            </button>
          </div>

          <div id="main-portal-card" className="relative">
            {/* The Luxury Gold / Platinum border light effect (Subtle & high class) */}
            <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-500/15 via-blue-200/10 to-indigo-505/15 rounded-3xl blur-[2px]"></div>

            {/* Premium Glassmorphic Core Container */}
            <div className="glass-panel-strong rounded-3xl p-6 md:p-8 shadow-xl relative backdrop-blur-3xl border border-white">
              
              {/* Header Title inside card for ultimate modularity & cleanup */}
              <div className="text-center mb-5">
                <h2 className="text-lg md:text-xl font-bold tracking-tight text-slate-900 font-sans leading-snug md:leading-normal">
                  {activeStep === 'form' 
                    ? (isThai ? 'ลงทะเบียนใช้งานอินเทอร์เน็ตฟรี' : 'Wi-Fi Registration Free')
                    : (isThai ? 'ลงทะเบียนสิทธิ์สำเร็จ' : 'Access Approved')}
                </h2>
              </div>

              <AnimatePresence mode="wait">
                {activeStep === 'form' ? (
                  <motion.div
                    key="registration-form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <WiFiForm
                      language={language}
                      onLanguageChange={setLanguage}
                      onSubmit={handleRegistrationComplete}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="registration-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {registrationData && (
                      <WiFiSuccess
                        registrationData={registrationData}
                        onDisconnect={handleDisconnection}
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Luxury clean micro copyright */}
          <div className="text-center">
            <span className="text-[10px] text-slate-400 font-semibold tracking-wider block uppercase">
              โรงพยาบาลสมเด็จพระเจ้าตากสินมหาราช &copy; 2026 • Encrypted Data Protection Standard
            </span>
          </div>

        </div>
      </main>
    </div>
  );
}
