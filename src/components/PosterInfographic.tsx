import React, { useState } from 'react';
import { 
  Megaphone, 
  Search, 
  ClipboardCheck, 
  Laptop, 
  Ban, 
  CloudDownload, 
  Calendar, 
  Clock, 
  QrCode, 
  CheckCircle2, 
  Sparkles, 
  Heart, 
  Maximize2, 
  BookOpen, 
  Check, 
  ArrowRight,
  ShieldAlert,
  Info
} from 'lucide-react';
import { ANNOUNCEMENT_META, ANNOUNCEMENT_RULES } from '../data/mockData';
import { AnnouncementRule } from '../types';

interface PosterInfographicProps {
  onSelectRule?: (rule: AnnouncementRule) => void;
  onOpenLineOA?: () => void;
  onOpenEssaySimulator?: () => void;
}

export const PosterInfographic: React.FC<PosterInfographicProps> = ({
  onSelectRule,
  onOpenLineOA,
  onOpenEssaySimulator
}) => {
  const [activeRuleModal, setActiveRuleModal] = useState<AnnouncementRule | null>(null);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  const handleRuleClick = (rule: AnnouncementRule) => {
    setActiveRuleModal(rule);
    if (onSelectRule) onSelectRule(rule);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Poster Container styled faithfully with Immersive UI theme */}
      <div 
        id="announcement-poster"
        className="relative overflow-hidden rounded-3xl bg-neutral-900/80 backdrop-blur-2xl p-4 sm:p-5 shadow-2xl shadow-purple-950/50 border border-white/10"
      >
        {/* Ambient Subtle Radial Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-600/15 rounded-full blur-3xl pointer-events-none" />

        {/* Subtle decorative dot pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:16px_16px]" />

        {/* Floating Emojis & Sparkles */}
        <div className="absolute top-3 left-4 text-amber-300 animate-pulse text-lg drop-shadow-[0_0_8px_rgba(252,211,77,0.5)]">✨</div>
        <div className="absolute top-12 right-6 text-pink-400 text-xl animate-bounce drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]">💖</div>
        <div className="absolute top-24 left-2 text-cyan-300 text-sm">⭐</div>

        {/* Top Header Card with Megaphone and Cute Title */}
        <div className="relative z-10 text-center mb-3">
          {/* Header pill label */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/[0.06] shadow-sm border border-white/10 text-violet-200 font-bold text-xs sm:text-sm tracking-wide mb-1.5 backdrop-blur-md">
            <Megaphone className="w-4 h-4 text-pink-400 animate-bounce -rotate-12" />
            <span>ประกาศถึง</span>
          </div>

          {/* Main Title Banner with gradient & glow */}
          <div className="relative inline-block my-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-rose-400 drop-shadow-[0_0_12px_rgba(236,72,153,0.3)] font-heading tracking-tight">
              นักศึกษาออนไลน์ทุกคน
            </h1>
          </div>

          {/* Semester Badge */}
          <div className="mt-1">
            <span className="inline-block px-4 py-0.5 rounded-full bg-white/[0.08] border border-white/10 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wider backdrop-blur-xs">
              {ANNOUNCEMENT_META.term}
            </span>
          </div>
        </div>

        {/* Big Main Announcement Box */}
        <div className="relative z-10 bg-emerald-950/40 rounded-2xl p-3.5 sm:p-4 shadow-lg border border-emerald-500/30 text-center mb-3.5 backdrop-blur-md">
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-full bg-emerald-500/30 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shadow-sm">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <h2 className="text-base sm:text-lg font-bold text-slate-100 font-heading">
              ขณะนี้ระบบได้เปิดกล่องเรียน
            </h2>
          </div>
          <p className="text-lg sm:text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-amber-300 font-heading tracking-tight leading-tight">
            ให้นักศึกษาเข้าตรวจสอบแล้ว
          </p>
        </div>

        {/* Subheader Banner */}
        <div className="relative z-10 text-center mb-3">
          <div className="inline-flex items-center justify-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-pink-500/20 border border-white/10">
            <Heart className="w-3.5 h-3.5 fill-white" />
            <span>อาจารย์แจ้งให้ทราบโดยทั่วกันดังนี้</span>
            <Heart className="w-3.5 h-3.5 fill-white" />
          </div>
        </div>

        {/* 4 Core Rule Interactive Cards */}
        <div className="relative z-10 space-y-2.5">
          {/* Rule 1: Course Box Inspection */}
          <div 
            id="poster-rule-1"
            onClick={() => handleRuleClick(ANNOUNCEMENT_RULES[0])}
            className="group relative bg-white/[0.04] hover:bg-white/[0.08] rounded-2xl p-3 shadow-md border border-white/10 hover:border-teal-500/40 transition-all cursor-pointer transform active:scale-[0.98] backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              {/* Number Badge */}
              <div className="w-8 h-8 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/40 flex items-center justify-center font-bold text-base shadow-sm flex-shrink-0">
                1
              </div>

              {/* Icon Illustration Graphic */}
              <div className="w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center flex-shrink-0 text-teal-400 relative">
                <Search className="w-5 h-5 text-teal-400" />
                <span className="absolute -bottom-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-teal-300/80 font-medium">ภายใน 2 สัปดาห์แรกของการเปิดเทอม</div>
                <div className="text-sm sm:text-base font-bold text-teal-200 font-heading">
                  ให้นักศึกษาตรวจสอบกล่องเรียน
                </div>
                <div className="text-[11px] text-slate-300 leading-snug mt-0.5">
                  หากไม่พบรายวิชาที่ลงทะเบียน จะต้องแจ้งอาจารย์ผ่านช่องทาง <span className="font-bold text-pink-400">Line OA Krirk Online</span> ทันที !
                </div>
              </div>
            </div>

            {/* Speech Bubble Right */}
            <div className="mt-2 flex justify-end">
              <div className="inline-flex items-center gap-1 bg-teal-500/20 text-teal-200 px-3 py-0.5 rounded-full text-[11px] font-bold border border-teal-500/30">
                <span>อย่าลืม เช็กน้าา 💖</span>
              </div>
            </div>
          </div>

          {/* Rule 2: Quiz & Activity Conditions */}
          <div 
            id="poster-rule-2"
            onClick={() => handleRuleClick(ANNOUNCEMENT_RULES[1])}
            className="group relative bg-white/[0.04] hover:bg-white/[0.08] rounded-2xl p-3 shadow-md border border-white/10 hover:border-pink-500/40 transition-all cursor-pointer transform active:scale-[0.98] backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              {/* Number Badge */}
              <div className="w-8 h-8 rounded-xl bg-pink-500/20 text-pink-300 border border-pink-500/40 flex items-center justify-center font-bold text-base shadow-sm flex-shrink-0">
                2
              </div>

              {/* Graphic Icon */}
              <div className="w-11 h-11 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center flex-shrink-0 text-pink-400">
                <BookOpen className="w-5 h-5 text-pink-400" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="text-xs sm:text-sm font-bold text-pink-400 flex items-center gap-1">
                  <span>สำคัญมาก!</span>
                  <span className="text-[10px] bg-pink-500/20 text-pink-200 px-1.5 py-0.2 rounded border border-pink-500/30">จำกัดเวลา/ครั้ง</span>
                </div>
                <div className="text-[11px] text-slate-400">ก่อนเริ่มทำกิจกรรมใด ๆ</div>
                <div className="text-sm font-bold text-slate-100 font-heading">
                  ให้อ่านเงื่อนไขและคำชี้แจงอย่างละเอียด
                </div>
                <div className="text-[11px] text-slate-300 leading-snug mt-0.5">
                  เพราะแบบฝึกหัดมีการจำกัดเวลา และ <span className="font-semibold text-pink-300">จำนวนครั้งในการเข้าทำ</span>
                </div>
              </div>

              {/* Clipboard Icon Graphic */}
              <div className="hidden sm:flex flex-col items-center justify-center bg-white/[0.04] border border-white/10 rounded-xl p-1.5 w-12 text-violet-400">
                <ClipboardCheck className="w-4 h-4" />
                <Clock className="w-3 h-3 text-pink-400 mt-1" />
              </div>
            </div>
          </div>

          {/* Rule 3: Essay No Copy & Paste */}
          <div 
            id="poster-rule-3"
            onClick={() => handleRuleClick(ANNOUNCEMENT_RULES[2])}
            className="group relative bg-white/[0.04] hover:bg-white/[0.08] rounded-2xl p-3 shadow-md border border-white/10 hover:border-sky-500/40 transition-all cursor-pointer transform active:scale-[0.98] backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              {/* Number Badge */}
              <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-300 border border-sky-500/40 flex items-center justify-center font-bold text-base shadow-sm flex-shrink-0">
                3
              </div>

              {/* Graphic Icon with Anti-paste */}
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0 relative">
                <Laptop className="w-5 h-5 text-sky-400" />
                <div className="absolute -top-1 -right-1 bg-rose-500/90 rounded-full p-0.5 text-white shadow-xs">
                  <Ban className="w-3 h-3 stroke-[3]" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="text-[11px] text-slate-400">แบบฝึกหัดที่มีกล่อง Essay ที่ต้องพิมพ์ตอบ</div>
                <div className="text-sm sm:text-base font-extrabold text-sky-300 font-heading">
                  ในระบบจะไม่ไม่อนุญาตให้
                </div>
                <div className="text-xs font-bold text-pink-400">
                  คัดลอกและวางข้อความได้ !
                </div>
              </div>
            </div>

            {/* Speech Bubble Right */}
            <div className="mt-2 flex justify-end">
              <div className="inline-flex items-center gap-1 bg-sky-500/20 text-sky-200 px-3 py-0.5 rounded-full text-[11px] font-bold border border-sky-500/30">
                <span>พิมพ์ตอบเอง เท่านั้นนะคะ 💬</span>
              </div>
            </div>
          </div>

          {/* Rule 4: Download Allowed During Term Only */}
          <div 
            id="poster-rule-4"
            onClick={() => handleRuleClick(ANNOUNCEMENT_RULES[3])}
            className="group relative bg-white/[0.04] hover:bg-white/[0.08] rounded-2xl p-3 shadow-md border border-white/10 hover:border-purple-500/40 transition-all cursor-pointer transform active:scale-[0.98] backdrop-blur-md"
          >
            <div className="flex items-start gap-3">
              {/* Number Badge */}
              <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center justify-center font-bold text-base shadow-sm flex-shrink-0">
                4
              </div>

              {/* Graphic Icon */}
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0 text-purple-400">
                <CloudDownload className="w-5 h-5 text-purple-400" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="text-xs sm:text-sm font-bold text-slate-300">
                  อนุญาตให้นักศึกษา Download
                </div>
                <div className="text-sm sm:text-base font-bold text-purple-300 font-heading">
                  เนื้อหาการเรียน
                </div>
                <div className="text-[11px] text-slate-400">
                  ภายในช่วงเวลาเรียนเท่านั้น !
                </div>
              </div>
            </div>

            {/* Speech Bubble Right */}
            <div className="mt-2 flex justify-end">
              <div className="inline-flex items-center gap-1 bg-purple-500/20 text-purple-200 px-3 py-0.5 rounded-full text-[11px] font-bold border border-purple-500/30">
                <span>จัดเวลาให้ดี นะคะ 💛</span>
              </div>
            </div>
          </div>
        </div>

        {/* Date Highlight Ribbon Box */}
        <div className="relative z-10 mt-3.5 bg-gradient-to-r from-violet-600 via-pink-600 to-rose-600 rounded-2xl p-3 text-white shadow-xl shadow-pink-500/20 text-center border border-white/20 backdrop-blur-md">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold mb-1 opacity-95 text-pink-100">
            <Calendar className="w-4 h-4 text-pink-200" />
            <span>! ระบบจะเปิดให้เรียนตั้งแต่วันที่</span>
          </div>

          <div className="text-lg sm:text-xl font-black font-heading text-amber-200 tracking-tight drop-shadow-[0_0_10px_rgba(251,191,36,0.5)] flex items-center justify-center gap-2">
            <Clock className="w-5 h-5 text-amber-300 animate-spin-slow" />
            <span>{ANNOUNCEMENT_META.startDate} ถึง {ANNOUNCEMENT_META.endDate} !</span>
          </div>

          <div className="text-[10px] text-pink-100/90 mt-0.5">
            {ANNOUNCEMENT_META.dateDisclaimer}
          </div>
        </div>

        {/* Footer Guidance & Line OA Section */}
        <div className="relative z-10 mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {/* Strict Compliance Warning */}
          <div className="sm:col-span-2 bg-white/[0.04] rounded-2xl p-3 border border-white/10 shadow-sm flex items-center gap-2.5 backdrop-blur-md">
            <div className="w-9 h-9 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 flex-shrink-0">
              <Heart className="w-5 h-5 fill-pink-400 text-pink-400" />
            </div>
            <div className="text-[11px] text-slate-300 leading-tight">
              <div className="font-semibold text-slate-200">นักศึกษาทุกคนต้องปฏิบัติตามอย่างเคร่งครัด</div>
              <div className="text-slate-400">เพื่อประโยชน์ของตัวนักศึกษาเอง</div>
              <div className="font-bold text-pink-400">ขอความร่วมมือทุกคน ! ⭐</div>
            </div>
          </div>

          {/* Line OA Krirk Online QR Code Box */}
          <div 
            id="line-oa-poster-card"
            onClick={onOpenLineOA}
            className="bg-white/[0.04] hover:bg-white/[0.08] rounded-2xl p-2.5 border border-emerald-500/30 hover:border-emerald-500/60 shadow-md flex flex-col items-center justify-center text-center cursor-pointer transition-all backdrop-blur-md group"
          >
            <div className="text-[10px] font-bold text-emerald-300 mb-1 flex items-center gap-1">
              <span>สอบถาม/แจ้งปัญหา</span>
            </div>
            <div className="w-14 h-14 bg-white rounded-lg p-1 border border-white/10 shadow-xs flex items-center justify-center mb-1 group-hover:scale-105 transition-transform">
              <QrCode className="w-full h-full text-slate-900" />
            </div>
            <div className="text-[9px] font-bold text-slate-200">Line OA</div>
            <div className="text-[8px] font-semibold text-emerald-400">Krirk Online</div>
          </div>
        </div>

        {/* Interactive Notice Overlay Indicator */}
        <div className="relative z-10 mt-2.5 text-center">
          <span className="text-[10px] font-medium text-slate-400 flex items-center justify-center gap-1">
            <Info className="w-3 h-3 text-cyan-400" />
            แตะที่ข้อ 1-4 หรือกล่อง Line OA เพื่อดูรายละเอียดและปฏิบัติตามขั้นตอน
          </span>
        </div>
      </div>

      {/* Modal Popup for Rule Details */}
      {activeRuleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-neutral-900/95 rounded-3xl p-5 shadow-2xl border border-white/15 backdrop-blur-2xl text-slate-100">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-pink-600 text-white flex items-center justify-center text-sm font-bold shadow-md shadow-pink-500/30 border border-white/20">
                  {activeRuleModal.number}
                </span>
                <h3 className="text-base font-bold text-white font-heading">
                  {activeRuleModal.title}
                </h3>
              </div>
              <button 
                onClick={() => setActiveRuleModal(null)}
                className="w-7 h-7 rounded-xl bg-white/10 text-slate-300 hover:bg-white/20 flex items-center justify-center text-sm font-bold transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="my-4 space-y-3">
              <div className="bg-white/[0.05] rounded-xl p-3 border border-white/10 text-xs text-slate-200 leading-relaxed font-medium">
                {activeRuleModal.description}
              </div>

              <div className="text-xs text-slate-300">
                <div className="font-bold text-white mb-1.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  แนวปฏิบัติและข้อควรทราบ:
                </div>
                <ul className="space-y-1.5 list-disc list-inside text-[11px] text-slate-300">
                  {activeRuleModal.detailedNotice.map((item, idx) => (
                    <li key={idx} className="leading-snug">{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => {
                  setActiveRuleModal(null);
                  if (activeRuleModal.number === 1 && onSelectRule) {
                    onSelectRule(activeRuleModal);
                  } else if (activeRuleModal.number === 3 && onOpenEssaySimulator) {
                    onOpenEssaySimulator();
                  } else if (activeRuleModal.number === 1 && onOpenLineOA) {
                    onOpenLineOA();
                  }
                }}
                className="flex-1 py-2.5 px-3 bg-gradient-to-r from-violet-600 to-pink-600 hover:from-violet-500 hover:to-pink-500 text-white rounded-xl font-bold text-xs shadow-lg shadow-pink-500/25 flex items-center justify-center gap-1.5 transition-all border border-white/10"
              >
                <span>{activeRuleModal.actionLabel || 'ดำเนินการตามข้อนี้'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveRuleModal(null)}
                className="py-2.5 px-3 bg-white/10 hover:bg-white/15 text-slate-300 rounded-xl font-semibold text-xs transition-colors border border-white/5"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
