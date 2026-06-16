/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ScrollText, ShieldCheck, Info } from 'lucide-react';

interface WiFiTermsProps {
  language: 'th' | 'en';
}

export default function WiFiTerms({ language }: WiFiTermsProps) {
  const isThai = language === 'th';

  return (
    <div className="space-y-4 text-xs leading-relaxed text-slate-600">
      <div className="flex items-center gap-2 pb-1 border-b border-blue-100/60 font-medium text-slate-800 text-[14px]">
        <ScrollText className="w-4 h-4 text-primary text-blue-500" />
        <span>
          {isThai 
            ? 'ข้อกำหนดและเงื่อนไขการใช้บริการเครือข่ายไร้สาย (WiFi)' 
            : 'Wireless Network (WiFi) Terms of Service'}
        </span>
      </div>

      <div className="h-44 overflow-y-auto pr-2 custom-scrollbar space-y-3 font-normal text-slate-600 text-[12px]">
        {isThai ? (
          <>
            <p className="font-semibold text-slate-700">1. การระบุตัวตนและบันทึกข้อมูล (พ.ร.บ. คอมพิวเตอร์ พ.ศ. 2560)</p>
            <p>
              ตามพระราชบัญญัติว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ พ.ศ. 2560 โรงพยาบาลจำเป็นต้องบันทึกประวัติการใช้งานระบบเครือข่ายอินเทอร์เน็ต รวมถึงข้อมูลชื่อ-นามสกุล หมายเลขบัตรประจำตัวประชาชน และหมายเลขโทรศัพท์ของผู้รับบริการ เพื่อความสอดคล้องตามกฎหมายข้อบังคับของราชการ
            </p>

            <p className="font-semibold text-slate-700">2. นโยบายความเป็นส่วนตัว (PDPA)</p>
            <p>
              ข้อมูลส่วนบุคคลของท่านที่กรอกในระบบนี้ จะได้รับการคุ้มครองและดูแลรักษาความปลอดภัยสูงสุดภายใต้พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) โรงพยาบาลจะใช้ข้อมูลนี้เพื่อวัตถุประสงค์ในการยืนยันตัวตนสำหรับบริการ Wi-Fi และสถิติเชิงปริมาณที่ไม่มีการเปิดเผยพฤติกรรมส่วนบุคคลเท่านั้น
            </p>

            <p className="font-semibold text-slate-700">3. ข้อตกลงความปลอดภัยและการใช้งาน</p>
            <p>
              ผู้ใช้บริการตกลงที่จะไม่ใช้ระบบเครือข่ายไร้สายนี้ในการดำเนินการใดๆ ที่ผิดกฎหมาย ละเมิดศีลธรรมอันดี หรือทำลายความลื่นไหลของเครือข่ายสำหรับบุคคลอื่นในโรงพยาบาล รวมถึงการพยายามแฮกข้อมูล ปล่อยมัลแวร์ หรือเผยแพร่เนื้อหาที่ไม่เหมาะสม
            </p>

            <p className="font-semibold text-slate-700">4. ระยะเวลาและรายละเอียดบริการ</p>
            <p>
              รหัสไวไฟนี้ให้สิทธิ์เชื่อมต่อฟรีด้วยความเร็วสูงสุดเป็นเวลา 24 ชั่วโมงต่อการลงทะเบียนหนึ่งครั้ง เมื่อครบกำหนดท่านสามารถลงทะเบียนซ้ำเพื่อรับสิทธิ์ใช้งานใหม่ได้
            </p>
          </>
        ) : (
          <>
            <p className="font-semibold text-slate-700">1. Identity Verification & Data Logging (Computer Crime Act)</p>
            <p>
              In accordance with Thailand's Computer-Related Crime Act B.E. 2560, the hospital is legally required to record internet connection history, including the visitor’s full official name, National Identification Card number (or passport), and mobile phone number for verification purposes.
            </p>

            <p className="font-semibold text-slate-700">2. Privacy & Data Protection Policy (PDPA)</p>
            <p>
              Your personal data collected through this portal is strictly secured and managed in compliance with the Personal Data Protection Act B.E. 2562 (PDPA). The hospital will securely process this information solely for identity validation to grant Wi-Fi access.
            </p>

            <p className="font-semibold text-slate-700">3. Usage Terms & General Restrictions</p>
            <p>
              Users agree not to exploit this wireless service for any unlawful activities, commercial distribution, malicious actions, or distribution of malware. Any attempt to breach hospital database networks is strictly prohibited.
            </p>

            <p className="font-semibold text-slate-700">4. Service Period & Limitations</p>
            <p>
              This account grants free high-speed Wi-Fi access for up to 24 consecutive hours. After expiration, users can re-register via this portal for extended access.
            </p>
          </>
        )}
      </div>

      <div className="p-2.5 rounded-lg bg-blue-50/50 border border-blue-100/60 flex gap-2 items-start text-[11px] text-blue-800">
        <Info className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
        <span>
          {isThai 
            ? 'การกดปุ่ม "ยอมรับเงื่อนไข" ถือว่าท่านตกลงยินยอมให้โรงพยาบาลบันทึกและตรวจสอบข้อมูลตามที่ระบุไว้ตามหลักเกณฑ์ของกระทรวงดิจิทัลฯ' 
            : 'By checking and accepting, you authorize the hospital to verify the specified credentials and log data in compliance with Ministry regulations.'}
        </span>
      </div>
    </div>
  );
}
