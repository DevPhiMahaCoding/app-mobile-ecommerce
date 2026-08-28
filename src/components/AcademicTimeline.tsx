import React from 'react';
import { 
  Calendar, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  DownloadCloud, 
  FileText, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ANNOUNCEMENT_META } from '../data/mockData';

export const AcademicTimeline: React.FC = () => {
  const milestones = [
    {
      date: '10 ส.ค. 2569',
      title: 'เปิดระบบกล่องเรียนวันแรก (Day 1)',
      desc: 'ระบบเปิดกล่องเรียนทุกวิชา เริ่มตรวจสอบรายวิชาที่ลงทะเบียน',
      status: 'completed',
      tag: 'เปิดเทอม บล็อก 2'
    },
    {
      date: '10 - 24 ส.ค. 2569',
      title: 'ช่วงเวลาตรวจสอบกล่องเรียน 2 สัปดาห์แรก',
      desc: 'หากไม่พบรายวิชา ต้องแจ้งผ่าน Line OA Krirk Online ทันที (ข้อ 1)',
      status: 'active',
      tag: 'สำคัญมาก'
    },
    {
      date: '1 ก.ย. - 25 ก.ย. 2569',
      title: 'ช่วงทำกิจกรรม & ส่งข้อสอบ Essay',
      desc: 'ทำแบบฝึกหัดจำกัดเวลา (ข้อ 2) และพิมพ์ตอบ Essay ด้วยตนเอง (ข้อ 3)',
      status: 'upcoming',
      tag: 'เก็บคะแนน'
    },
    {
      date: '9 ต.ค. 2569',
      title: 'สิ้นสุดการเรียน & ปิดระบบดาวน์โหลด',
      desc: 'วันสุดท้ายของการเรียนบล็อก 2 และปิดสิทธิ์การดาวน์โหลดเอกสาร (ข้อ 4)',
      status: 'deadline',
      tag: 'วันปิดระบบ'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-900/80 via-indigo-900/80 to-blue-900/80 rounded-3xl p-4 text-white shadow-xl shadow-purple-950/40 relative overflow-hidden border border-white/15 backdrop-blur-xl">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-purple-200 mb-2 border border-white/10">
            <Calendar className="w-3.5 h-3.5 text-purple-300" />
            <span>กำหนดการสำคัญ บล็อก 2 (1/692)</span>
          </div>
          <h2 className="text-xl font-bold font-heading">
            ปฏิทินการเรียน 10 ส.ค. - 9 ต.ค. 2569
          </h2>
          <p className="text-xs text-purple-100/90 mt-1 leading-relaxed">
            ติดตามช่วงเวลาสำคัญและกำหนดการปิดดาวน์โหลดเอกสาร
          </p>
        </div>
      </div>

      {/* Countdown Card */}
      <div className="bg-white/[0.04] rounded-3xl p-4 shadow-xl border border-white/10 text-center space-y-2 backdrop-blur-md">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          ระยะเวลาเปิดระบบการเรียนการสอน
        </div>
        <div className="text-xl font-extrabold text-white font-heading flex items-center justify-center gap-2">
          <Clock className="w-5 h-5 text-pink-400 animate-pulse" />
          <span>10 ส.ค. 2569 — 9 ต.ค. 2569</span>
        </div>
        <div className="inline-block px-3 py-1 rounded-full bg-pink-500/20 border border-pink-500/30 text-pink-300 text-xs font-bold">
          {ANNOUNCEMENT_META.dateDisclaimer}
        </div>
      </div>

      {/* Milestones Vertical Steps */}
      <div className="bg-white/[0.04] rounded-3xl p-5 shadow-xl border border-white/10 space-y-4 backdrop-blur-md">
        <h3 className="text-sm font-bold text-slate-200 font-heading flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>เส้นทางเวลาตลอดภาคการศึกษา</span>
        </h3>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
          {milestones.map((item, index) => {
            const isCompleted = item.status === 'completed';
            const isActive = item.status === 'active';
            const isDeadline = item.status === 'deadline';

            return (
              <div key={index} className="relative group">
                {/* Node circle */}
                <div 
                  className={`absolute -left-6 top-0 w-5 h-5 rounded-full border-2 flex items-center justify-center shadow-xs ${
                    isCompleted 
                      ? 'bg-emerald-500 border-emerald-300 text-white' 
                      : isActive 
                      ? 'bg-pink-500 border-pink-300 ring-4 ring-pink-500/30 text-white animate-pulse'
                      : isDeadline
                      ? 'bg-amber-500 border-amber-300 text-white'
                      : 'bg-neutral-800 border-neutral-600 text-slate-500'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                </div>

                <div className="bg-white/[0.03] p-3.5 rounded-2xl border border-white/10 group-hover:border-white/20 transition-all backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white font-heading">
                      {item.title}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                      isActive 
                        ? 'bg-pink-500/20 text-pink-300 border-pink-500/40' 
                        : isDeadline 
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' 
                        : 'bg-white/[0.08] text-slate-300 border-white/10'
                    }`}>
                      {item.tag}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-purple-300 font-semibold mt-1">
                    🗓️ {item.date}
                  </div>

                  <p className="text-xs text-slate-300/90 mt-1 leading-snug">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
