import React, { useState } from 'react';
import { 
  Megaphone, 
  BookOpen, 
  CheckSquare, 
  MessageSquare, 
  Calendar, 
  Laptop, 
  Smartphone, 
  Maximize2, 
  Minimize2, 
  Bell, 
  User, 
  Sparkles, 
  ShieldCheck, 
  Heart,
  Search,
  ExternalLink,
  ChevronRight,
  GraduationCap
} from 'lucide-react';
import { PosterInfographic } from './components/PosterInfographic';
import { CourseBoxManager } from './components/CourseBoxManager';
import { EssaySimulator } from './components/EssaySimulator';
import { ChecklistTracker } from './components/ChecklistTracker';
import { LineOAHotline } from './components/LineOAHotline';
import { AcademicTimeline } from './components/AcademicTimeline';
import { INITIAL_COURSES, INITIAL_CHECKLIST, ANNOUNCEMENT_META } from './data/mockData';
import { ChecklistItem, AnnouncementRule } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'poster' | 'courses' | 'essay' | 'checklist' | 'line_oa' | 'timeline'>('poster');
  const [isPhoneFrame, setIsPhoneFrame] = useState<boolean>(true);
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(INITIAL_CHECKLIST);
  const [showNotificationPopup, setShowNotificationPopup] = useState<boolean>(false);
  const [activeNoticeAlert, setActiveNoticeAlert] = useState<string | null>(
    'ขณะนี้ระบบได้เปิดกล่องเรียน 1/2569 บล็อก 2 ให้เข้าตรวจสอบแล้ว'
  );

  const toggleChecklistItem = (id: string) => {
    setChecklistItems(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const markChecklistByRef = (refNumber: number) => {
    setChecklistItems(prev => prev.map(item => 
      item.ruleRef === refNumber ? { ...item, completed: true } : item
    ));
  };

  const handleSelectRule = (rule: AnnouncementRule) => {
    if (rule.number === 1) {
      setActiveTab('courses');
    } else if (rule.number === 3) {
      setActiveTab('essay');
    } else if (rule.number === 4) {
      setActiveTab('courses');
    }
  };

  const completedChecklistCount = checklistItems.filter(i => i.completed).length;

  return (
    <div className="relative min-h-screen bg-[#050508] text-slate-100 flex flex-col items-center justify-start p-2 sm:p-4 selection:bg-violet-500 selection:text-white overflow-x-hidden">
      {/* Background Ambient Glow Orbs */}
      <div className="ambient-glow-orb w-96 h-96 bg-purple-600/30 -top-20 -left-20" />
      <div className="ambient-glow-orb w-96 h-96 bg-pink-600/25 top-1/3 -right-24" />
      <div className="ambient-glow-orb w-80 h-80 bg-cyan-600/20 bottom-10 left-10" />

      {/* Top Device Bar & Quick Controls */}
      <header className="relative z-10 w-full max-w-lg mb-2 flex items-center justify-between px-2 py-1 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 via-fuchsia-500 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/30 border border-white/20">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h1 className="font-bold text-white tracking-tight flex items-center gap-1.5 font-heading">
              <span>Krirk Online Mobile</span>
              <span className="text-[10px] bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded-full font-sans">
                1/692
              </span>
            </h1>
          </div>
        </div>

        {/* View Frame Mode Toggle */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPhoneFrame(!isPhoneFrame)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 text-[11px] font-semibold border border-white/10 backdrop-blur-md transition-all shadow-sm hover:border-violet-500/40"
            title="สลับโหมดกรอบโทรศัพท์ / เต็มจอ"
          >
            {isPhoneFrame ? (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-violet-400" />
                <span className="hidden sm:inline">เต็มจอ</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5 text-pink-400" />
                <span className="hidden sm:inline">กรอบมือถือ</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Mobile App Container */}
      <main className={`relative z-10 w-full transition-all duration-300 ${
        isPhoneFrame 
          ? 'max-w-[420px] rounded-[42px] border-[8px] border-neutral-900 shadow-2xl shadow-purple-950/50 overflow-hidden bg-neutral-950/80 backdrop-blur-2xl ring-1 ring-white/10' 
          : 'max-w-md rounded-3xl border border-white/10 shadow-2xl shadow-purple-950/40 overflow-hidden bg-neutral-950/80 backdrop-blur-2xl'
      }`}>
        {/* Phone Top Status Bar (Only in phone frame) */}
        {isPhoneFrame && (
          <div className="bg-black/60 backdrop-blur-md px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-semibold text-slate-400 select-none border-b border-white/5">
            <span className="font-mono text-white/90">09:41</span>
            {/* Dynamic Island */}
            <div className="w-24 h-4 bg-black/90 border border-white/10 rounded-full flex items-center justify-center gap-1.5 px-2 shadow-inner">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] text-slate-300 font-mono tracking-wider">Krirk Online</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-white/90 font-mono">
              <span>5G</span>
              <span>100%</span>
            </div>
          </div>
        )}

        {/* Mobile App Header */}
        <div className="bg-neutral-950/70 backdrop-blur-xl px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 via-pink-500 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-pink-500/25 border border-white/20">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-violet-400 font-bold tracking-wider uppercase flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>{ANNOUNCEMENT_META.term}</span>
              </div>
              <div className="text-xs font-bold text-white font-heading truncate max-w-[170px]">
                ประกาศกล่องเรียนออนไลน์
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowNotificationPopup(!showNotificationPopup)}
              className="relative p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-300 transition-all"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 ring-2 ring-neutral-950 animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 ring-2 ring-neutral-950" />
            </button>

            <button
              onClick={() => setActiveTab('checklist')}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold flex items-center gap-1 backdrop-blur-xs hover:bg-emerald-500/25 transition-colors"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{completedChecklistCount}/{checklistItems.length}</span>
            </button>
          </div>
        </div>

        {/* Floating Notification Drawer / Toast */}
        {showNotificationPopup && (
          <div className="bg-neutral-900/90 backdrop-blur-xl border-b border-violet-500/30 p-3.5 text-xs text-slate-200 animate-in slide-in-from-top-2">
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>แจ้งเตือนสำคัญประจำบล็อก 2</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  โปรดตรวจสอบกล่องเรียนภายใน 2 สัปดาห์แรก (10 - 24 ส.ค. 2569) และห้ามคัดลอก/วางในกล่อง Essay
                </p>
              </div>
              <button
                onClick={() => setShowNotificationPopup(false)}
                className="text-slate-400 hover:text-white text-xs p-1"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Tab Pills Navigator */}
        <div className="bg-neutral-950/50 backdrop-blur-md px-3 py-2.5 border-b border-white/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('poster')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'poster' 
                ? 'bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow-lg shadow-pink-500/25 border border-pink-400/30' 
                : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            <Megaphone className="w-3.5 h-3.5" />
            <span>ใบประกาศรูปภาพ</span>
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'courses' 
                ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/25 border border-cyan-400/30' 
                : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>กล่องเรียน & เอกสาร</span>
          </button>

          <button
            onClick={() => setActiveTab('essay')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'essay' 
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 border border-sky-400/30' 
                : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            <span>Essay Simulator</span>
          </button>

          <button
            onClick={() => setActiveTab('checklist')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'checklist' 
                ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-500/25 border border-rose-400/30' 
                : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>เช็กลิสต์ ({completedChecklistCount})</span>
          </button>

          <button
            onClick={() => setActiveTab('line_oa')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'line_oa' 
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-500/25 border border-emerald-400/30' 
                : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Line OA</span>
          </button>

          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all ${
              activeTab === 'timeline' 
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/25 border border-purple-400/30' 
                : 'bg-white/[0.04] text-slate-400 hover:text-slate-200 border border-white/5'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>กำหนดการ</span>
          </button>
        </div>

        {/* Scrollable Main Content Area */}
        <div className="p-3 sm:p-4 max-h-[620px] overflow-y-auto no-scrollbar bg-neutral-950/30">
          {activeTab === 'poster' && (
            <div className="space-y-3">
              <PosterInfographic 
                onSelectRule={handleSelectRule}
                onOpenLineOA={() => setActiveTab('line_oa')}
                onOpenEssaySimulator={() => setActiveTab('essay')}
              />
            </div>
          )}

          {activeTab === 'courses' && (
            <CourseBoxManager 
              courses={INITIAL_COURSES}
              onReportMissingCourse={() => setActiveTab('line_oa')}
              onOpenEssaySimulator={() => setActiveTab('essay')}
            />
          )}

          {activeTab === 'essay' && (
            <EssaySimulator 
              onSuccessChecklist={() => markChecklistByRef(3)}
            />
          )}

          {activeTab === 'checklist' && (
            <ChecklistTracker 
              items={checklistItems}
              onToggleItem={toggleChecklistItem}
              onNavigateToTab={(tab) => setActiveTab(tab as any)}
            />
          )}

          {activeTab === 'line_oa' && (
            <LineOAHotline 
              onSuccessReport={() => markChecklistByRef(1)}
            />
          )}

          {activeTab === 'timeline' && (
            <AcademicTimeline />
          )}
        </div>

        {/* Bottom Mobile Navigation Bar */}
        <nav className="bg-neutral-950/80 backdrop-blur-xl border-t border-white/10 px-2 py-2 flex items-center justify-around text-center select-none">
          <button
            onClick={() => setActiveTab('poster')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-2.5 rounded-xl transition-all ${
              activeTab === 'poster' ? 'text-pink-400 font-bold drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Megaphone className="w-4 h-4" />
            <span className="text-[10px]">ประกาศ</span>
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-2.5 rounded-xl transition-all ${
              activeTab === 'courses' ? 'text-teal-400 font-bold drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span className="text-[10px]">กล่องเรียน</span>
          </button>

          <button
            onClick={() => setActiveTab('essay')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-2.5 rounded-xl transition-all ${
              activeTab === 'essay' ? 'text-sky-400 font-bold drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Laptop className="w-4 h-4" />
            <span className="text-[10px]">Essay</span>
          </button>

          <button
            onClick={() => setActiveTab('checklist')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-2.5 rounded-xl transition-all relative ${
              activeTab === 'checklist' ? 'text-pink-400 font-bold drop-shadow-[0_0_8px_rgba(244,114,182,0.5)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span className="text-[10px]">เช็กลิสต์</span>
            {completedChecklistCount < checklistItems.length && (
              <span className="absolute top-0 right-2 w-2 h-2 rounded-full bg-pink-500 shadow-sm shadow-pink-500/80" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('line_oa')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-2.5 rounded-xl transition-all ${
              activeTab === 'line_oa' ? 'text-emerald-400 font-bold drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span className="text-[10px]">Line OA</span>
          </button>
        </nav>

        {/* Home Indicator Bar */}
        {isPhoneFrame && (
          <div className="bg-neutral-950/90 py-1.5 flex justify-center border-t border-white/5">
            <div className="w-32 h-1 bg-white/20 rounded-full" />
          </div>
        )}
      </main>
    </div>
  );
}
