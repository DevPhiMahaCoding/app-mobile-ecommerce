import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Award, 
  Sparkles, 
  ShieldCheck, 
  Calendar, 
  Share2, 
  Download,
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { ChecklistItem } from '../types';
import { ANNOUNCEMENT_META } from '../data/mockData';

interface ChecklistTrackerProps {
  items: ChecklistItem[];
  onToggleItem: (id: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

export const ChecklistTracker: React.FC<ChecklistTrackerProps> = ({
  items,
  onToggleItem,
  onNavigateToTab
}) => {
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const completedCount = items.filter(i => i.completed).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);
  const isAllCompleted = completedCount === items.length;

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Header Progress Card */}
      <div className="bg-gradient-to-r from-pink-800/80 via-rose-800/80 to-purple-800/80 rounded-3xl p-5 text-white shadow-xl shadow-pink-950/40 relative overflow-hidden border border-white/15 backdrop-blur-xl">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-pink-200 border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-pink-300" />
              <span>การรับทราบประกาศ 1/692</span>
            </div>
            <span className="text-sm font-extrabold text-amber-300 drop-shadow-sm">{progressPercent}% สำเร็จ</span>
          </div>

          <h2 className="text-xl font-bold font-heading mt-2">
            บันทึกความพร้อมนักศึกษา
          </h2>
          <p className="text-xs text-pink-100/90 mt-0.5 leading-relaxed">
            เช็กลิสต์ 5 ขั้นตอนสำคัญตามประกาศของอาจารย์ผู้สอน
          </p>

          {/* Progress bar */}
          <div className="w-full h-2.5 bg-black/30 rounded-full mt-4 overflow-hidden p-0.5 border border-white/10">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 rounded-full transition-all duration-500 shadow-xs" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="bg-white/[0.04] rounded-3xl p-4 shadow-xl border border-white/10 space-y-2.5 backdrop-blur-md">
        <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs">
          <span className="font-bold text-slate-200">รายการที่ต้องตรวจสอบ</span>
          <span className="text-slate-400 font-medium">({completedCount}/{items.length} เรียบร้อย)</span>
        </div>

        <div className="space-y-2">
          {items.map((item, index) => {
            return (
              <div 
                key={item.id}
                onClick={() => onToggleItem(item.id)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 backdrop-blur-xs ${
                  item.completed 
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200' 
                    : 'bg-white/[0.03] border-white/10 hover:border-white/20 text-slate-200'
                }`}
              >
                <div className="mt-0.5 flex-shrink-0">
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-500/20" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-500" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold font-heading ${item.completed ? 'text-emerald-300 line-through opacity-80' : 'text-white'}`}>
                      {index + 1}. {item.title}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/[0.08] text-slate-300 font-semibold border border-white/10">
                      ข้อ {item.ruleRef}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certificate / Verification button */}
        <div className="pt-2">
          <button
            onClick={() => setShowCertificate(true)}
            className={`w-full py-2.5 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg border border-white/10 ${
              isAllCompleted
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-emerald-500/30 animate-pulse'
                : 'bg-white/[0.08] hover:bg-white/[0.14] text-white hover:border-pink-500/30'
            }`}
          >
            <Award className="w-4 h-4 text-amber-300" />
            <span>
              {isAllCompleted ? 'ดูบัตรรับรองความพร้อมนักศึกษา (สำเร็จ 100%)' : 'ดูสรุปสถานะการรับทราบประกาศ'}
            </span>
          </button>
        </div>
      </div>

      {/* Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="w-full max-w-sm bg-gradient-to-b from-neutral-900 via-neutral-950 to-black rounded-3xl p-6 shadow-2xl border-2 border-amber-400/40 text-center relative overflow-hidden backdrop-blur-2xl">
            {/* Ambient inner glow */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-amber-500/15 rounded-full blur-2xl pointer-events-none" />

            <div className="w-14 h-14 bg-amber-500/20 text-amber-300 rounded-2xl flex items-center justify-center mx-auto shadow-md mb-3 border border-amber-400/30">
              <Award className="w-8 h-8 text-amber-300" />
            </div>

            <div className="text-[11px] font-bold tracking-widest text-amber-400 uppercase">
              Krirk University Online Portal
            </div>

            <h3 className="text-lg font-black text-white font-heading mt-1">
              บัตรยืนยันการรับทราบประกาศ
            </h3>
            <p className="text-xs font-semibold text-pink-400">
              {ANNOUNCEMENT_META.term}
            </p>

            <div className="my-4 bg-white/[0.05] rounded-2xl p-3.5 border border-white/10 text-left text-xs space-y-1.5 backdrop-blur-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">สถานะความพร้อม:</span>
                <span className="font-bold text-emerald-400">
                  {isAllCompleted ? 'ครบถ้วนสมบูรณ์ (100%)' : `รับทราบ ${completedCount}/${items.length} รายการ`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">ช่วงเวลาเรียน:</span>
                <span className="font-semibold text-slate-200">10 ส.ค. - 9 ต.ค. 2569</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">ช่องทางฉุกเฉิน:</span>
                <span className="font-bold text-teal-400">Line OA Krirk Online</span>
              </div>
            </div>

            <p className="text-[10px] text-slate-400 leading-relaxed mb-4">
              "นักศึกษาทุกคนต้องปฏิบัติตามอย่างเคร่งครัด เพื่อประโยชน์ของตัวนักศึกษาเอง"
            </p>

            <button
              onClick={() => setShowCertificate(false)}
              className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-xs transition-colors border border-white/10"
            >
              ปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
