import React, { useState } from 'react';
import { 
  QrCode, 
  MessageSquare, 
  Copy, 
  Check, 
  Send, 
  AlertCircle, 
  CheckCircle2, 
  HelpCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { ANNOUNCEMENT_META } from '../data/mockData';

interface LineOAHotlineProps {
  onSuccessReport?: () => void;
}

export const LineOAHotline: React.FC<LineOAHotlineProps> = ({ onSuccessReport }) => {
  const [studentId, setStudentId] = useState<string>('6811200452');
  const [studentName, setStudentName] = useState<string>('สมคิด เรียนดี');
  const [courseCode, setCourseCode] = useState<string>('GEN1101');
  const [details, setDetails] = useState<string>('ลงทะเบียนเรียนในเทอม 1/2569 บล็อก 2 แล้ว แต่ยังไม่พบกล่องวิชานี้ในระบบ');
  const [copied, setCopied] = useState<boolean>(false);
  const [submittedTicket, setSubmittedTicket] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const formattedLineMessage = `[แจ้งปัญหาเปิดกล่องเรียน 1/692]\nรหัสนักศึกษา: ${studentId}\nชื่อ-นามสกุล: ${studentName}\nวิชาที่พบปัญหา: ${courseCode}\nรายละเอียด: ${details}`;

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(formattedLineMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedTicket(true);
    if (onSuccessReport) {
      onSuccessReport();
    }
  };

  const faqs = [
    {
      q: 'ทำไมกล่องเรียนของวิชาที่ลงทะเบียนยังไม่ขึ้น?',
      a: 'ระบบเปิดกล่องเรียนแล้วตามประกาศ หากเพิ่งชำระเงินหรือลงทะเบียนเพิ่ม อาจใช้เวลาอัปเดตข้อมูล 24-48 ชั่วโมง หากเกิน 2 สัปดาห์แรกต้องรีบแจ้งผ่าน Line OA Krirk Online ทันที'
    },
    {
      q: 'ข้อสอบ Essay ทำไมกดวาง (Ctrl+V) ไม่ได้?',
      a: 'ระบบล็อกคำสั่งวางข้อความตามข้อกำหนดข้อที่ 3 เพื่อให้นักศึกษาพิมพ์เรียบเรียงด้วยตนเอง ไม่สามารถคัดลอกจากภายนอกมาวางได้'
    },
    {
      q: 'ดาวน์โหลดไฟล์เอกสารการเรียนได้ถึงเมื่อไหร่?',
      a: 'สามารถดาวน์โหลดได้ภายในช่วงเวลาเรียน คือตั้งแต่วันที่ 10 สิงหาคม ถึง 9 ตุลาคม 2569 เท่านั้น หลังจากนั้นระบบจะปิดการดาวน์โหลดตามระเบียบ'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800/80 via-teal-800/80 to-cyan-800/80 rounded-3xl p-4 text-white shadow-xl shadow-emerald-950/40 relative overflow-hidden border border-white/15 backdrop-blur-xl">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-emerald-200 mb-2 border border-white/10">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-300" />
            <span>ช่องทางติดต่อทางการ</span>
          </div>
          <h2 className="text-xl font-bold font-heading">
            {ANNOUNCEMENT_META.supportChannel}
          </h2>
          <p className="text-xs text-emerald-100/90 mt-1 leading-relaxed">
            สอบถามข้อมูล แจ้งไม่พบกล่องรายวิชา หรือแจ้งปัญหาการใช้งานตลอด 24 ชม.
          </p>
        </div>
      </div>

      {/* QR Code & Direct Connect Card */}
      <div className="bg-white/[0.04] rounded-3xl p-5 shadow-xl border border-white/10 text-center space-y-3 backdrop-blur-md">
        <div className="w-36 h-36 bg-white/[0.08] rounded-2xl p-3 border-2 border-emerald-500/40 mx-auto shadow-inner flex flex-col items-center justify-center relative group backdrop-blur-xs">
          <QrCode className="w-full h-full text-emerald-400" />
          <div className="absolute inset-0 bg-emerald-950/90 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-emerald-200 text-[11px] font-bold p-2 text-center">
            สแกนเพื่อเพิ่มเพื่อน Line OA
          </div>
        </div>

        <div>
          <div className="text-sm font-bold text-white font-heading">
            Line Official Account: @krirkonline
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            สแกน QR Code ข้างต้น หรือเพิ่มเพื่อนด้วย ID เพื่อติดต่ออาจารย์และเจ้าหน้าที่
          </p>
        </div>

        <div className="pt-1 flex items-center justify-center gap-2">
          <button
            onClick={() => {
              navigator.clipboard.writeText('@krirkonline');
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="py-2 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all border border-white/10"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'คัดลอก ID แล้ว' : 'คัดลอก @krirkonline'}</span>
          </button>

          <a
            href="https://line.me"
            target="_blank"
            rel="noreferrer"
            className="py-2 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-lg shadow-emerald-950/40 border border-white/10"
          >
            <Send className="w-3.5 h-3.5" />
            <span>เปิดแอป LINE</span>
          </a>
        </div>
      </div>

      {/* Form to generate quick report message */}
      <div className="bg-white/[0.04] rounded-3xl p-4 shadow-xl border border-white/10 space-y-3 backdrop-blur-md">
        <div className="flex items-center gap-2 pb-2 border-b border-white/10 text-xs font-bold text-slate-200">
          <AlertCircle className="w-4 h-4 text-pink-400" />
          <span>แบบฟอร์มแจ้งปัญหา / ไม่พบกล่องวิชา (ข้อ 1)</span>
        </div>

        {!submittedTicket ? (
          <form onSubmit={handleSubmitTicket} className="space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">รหัสนักศึกษา</label>
                <input
                  type="text"
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs bg-black/40 border border-white/10 text-slate-100 rounded-xl focus:ring-1 focus:ring-emerald-400/50 focus:border-emerald-400/70 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">ชื่อ-นามสกุล</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                  className="w-full px-3 py-2 text-xs bg-black/40 border border-white/10 text-slate-100 rounded-xl focus:ring-1 focus:ring-emerald-400/50 focus:border-emerald-400/70 outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">รหัสวิชาที่มีปัญหา</label>
              <input
                type="text"
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                placeholder="เช่น GEN1101, MGT2204"
                required
                className="w-full px-3 py-2 text-xs bg-black/40 border border-white/10 text-slate-100 placeholder-slate-500 rounded-xl focus:ring-1 focus:ring-emerald-400/50 focus:border-emerald-400/70 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">รายละเอียดปัญหา</label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                rows={2}
                required
                className="w-full px-3 py-2 text-xs bg-black/40 border border-white/10 text-slate-100 placeholder-slate-500 rounded-xl focus:ring-1 focus:ring-emerald-400/50 focus:border-emerald-400/70 outline-hidden resize-none"
              />
            </div>

            <div className="pt-1 flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyMessage}
                className="py-2 px-3 bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all border border-white/10"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>คัดลอกข้อความ</span>
              </button>

              <button
                type="submit"
                className="flex-1 py-2 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-1.5 transition-all border border-white/10"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ส่งเรื่องแจ้งเจ้าหน้าที่</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-emerald-950/40 p-4 rounded-2xl border border-emerald-500/30 text-center space-y-2 backdrop-blur-md">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="text-sm font-bold text-emerald-200 font-heading">
              บันทึกรายการแจ้งปัญหาเรียบร้อย
            </h4>
            <p className="text-xs text-emerald-300/90">
              เจ้าหน้าที่ได้รับเรื่องตรวจสอบกล่องเรียนวิชา {courseCode} แล้ว จะดำเนินการตรวจสอบภายใน 24 ชม.
            </p>
            <button
              onClick={() => setSubmittedTicket(false)}
              className="mt-2 text-xs text-teal-300 hover:text-teal-200 underline font-semibold"
            >
              แจ้งเรื่องอื่นเพิ่มเติม
            </button>
          </div>
        )}
      </div>

      {/* FAQ Accordion */}
      <div className="bg-white/[0.04] rounded-3xl p-4 shadow-xl border border-white/10 space-y-2 backdrop-blur-md">
        <div className="flex items-center gap-1.5 pb-2 border-b border-white/10 text-xs font-bold text-slate-200">
          <HelpCircle className="w-4 h-4 text-cyan-400" />
          <span>คำถามที่พบบ่อย (FAQ)</span>
        </div>

        <div className="space-y-1.5">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-white/5 rounded-xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-2.5 text-left bg-white/[0.03] hover:bg-white/[0.06] flex items-center justify-between gap-2 text-xs font-semibold text-slate-200 transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              {openFaq === idx && (
                <div className="p-2.5 bg-black/30 text-[11px] text-slate-300 leading-relaxed border-t border-white/5">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
