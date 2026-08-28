import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  AlertCircle, 
  Download, 
  FileText, 
  Video, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  User, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  PlusCircle,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { CourseBox, CourseMaterial } from '../types';
import { ANNOUNCEMENT_META } from '../data/mockData';

interface CourseBoxManagerProps {
  courses: CourseBox[];
  onReportMissingCourse: () => void;
  onOpenEssaySimulator: () => void;
}

export const CourseBoxManager: React.FC<CourseBoxManagerProps> = ({
  courses,
  onReportMissingCourse,
  onOpenEssaySimulator
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(courses[0]?.id || null);
  const [downloadedList, setDownloadedList] = useState<Record<string, boolean>>({
    'm1': true,
    'm3': true,
    'm6': true
  });
  const [downloadSuccessMsg, setDownloadSuccessMsg] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedCourseId(expandedCourseId === id ? null : id);
  };

  const handleDownload = (material: CourseMaterial) => {
    setDownloadedList(prev => ({ ...prev, [material.id]: true }));
    setDownloadSuccessMsg(`ดาวน์โหลด "${material.title}" สำเร็จ`);
    setTimeout(() => setDownloadSuccessMsg(null), 3000);
  };

  const filteredCourses = courses.filter(c => 
    c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800/80 via-emerald-800/80 to-cyan-800/80 rounded-3xl p-4 text-white shadow-xl shadow-teal-950/40 relative overflow-hidden border border-white/15 backdrop-blur-xl">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-teal-200 mb-2 border border-white/10">
            <Search className="w-3.5 h-3.5" />
            <span>ตรวจสอบกล่องเรียน 1/2569 บล็อก 2</span>
          </div>
          <h2 className="text-xl font-bold font-heading">
            กล่องเรียนของฉัน ({courses.length} วิชา)
          </h2>
          <p className="text-xs text-teal-100/90 mt-1 leading-relaxed">
            ตรวจสอบรายวิชาให้ตรงตามแผน หากไม่พบให้กดแจ้ง Line OA ภายใน 2 สัปดาห์แรก
          </p>
        </div>
      </div>

      {/* 2-Week Window Urgent Warning Card */}
      <div className="bg-amber-950/40 rounded-2xl p-3.5 border border-amber-500/30 shadow-md flex items-start gap-3 backdrop-blur-md">
        <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="text-xs font-bold text-amber-300 font-heading">
            ช่วงเวลาตรวจกล่องเรียน (2 สัปดาห์แรก)
          </div>
          <div className="text-[11px] text-amber-200/90 leading-snug mt-0.5">
            หากลงทะเบียนแล้วไม่พบกล่องวิชา กรุณากดแจ้งอาจารย์ทันที
          </div>
          <button
            onClick={onReportMissingCourse}
            className="mt-2 text-xs font-bold text-teal-200 bg-teal-950/60 px-3 py-1.5 rounded-xl border border-teal-500/40 shadow-sm hover:bg-teal-900/60 flex items-center gap-1 transition-all"
          >
            <PlusCircle className="w-3.5 h-3.5 text-teal-400" />
            <span>แจ้งไม่พบรายวิชาที่ลงทะเบียน</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ค้นหารหัสวิชา หรือ ชื่ออาจารย์..."
          className="w-full pl-10 pr-4 py-2.5 bg-white/[0.05] rounded-2xl border border-white/10 text-xs sm:text-sm focus:border-teal-400/60 focus:ring-1 focus:ring-teal-400/30 outline-hidden shadow-inner text-slate-100 placeholder-slate-400 backdrop-blur-md"
        />
      </div>

      {/* Download Alert Toast */}
      {downloadSuccessMsg && (
        <div className="bg-emerald-600/90 text-white px-3 py-2 rounded-xl text-xs font-medium shadow-lg border border-emerald-400/30 flex items-center gap-2 animate-in fade-in slide-in-from-top-2 backdrop-blur-md">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span className="truncate">{downloadSuccessMsg}</span>
        </div>
      )}

      {/* Courses List */}
      <div className="space-y-3">
        {filteredCourses.map((course) => {
          const isExpanded = expandedCourseId === course.id;
          return (
            <div 
              key={course.id}
              className="bg-white/[0.04] rounded-3xl border border-white/10 shadow-lg overflow-hidden transition-all backdrop-blur-md hover:border-white/20"
            >
              {/* Header Box */}
              <div 
                onClick={() => toggleExpand(course.id)}
                className="p-4 cursor-pointer hover:bg-white/[0.03] transition-colors flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-teal-500/20 text-teal-300 flex items-center justify-center font-bold text-sm border border-teal-500/30 flex-shrink-0">
                    {course.code.substring(0, 3)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-teal-300 font-mono">{course.code}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                        เปิดกล่องเรียนแล้ว
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white font-heading mt-0.5 leading-snug">
                      {course.name}
                    </h3>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1.5 mt-1">
                      <User className="w-3 h-3 text-slate-400" />
                      <span>{course.instructor}</span>
                      <span>•</span>
                      <span>{course.credits} หน่วยกิต</span>
                    </div>
                  </div>
                </div>

                <div className="text-slate-400 p-1">
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-teal-300" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </div>

              {/* Collapsible Content: Modules, Quizzes, Downloads, Essay info */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-1 border-t border-white/5 space-y-3 bg-black/20">
                  {/* Progress Bar */}
                  <div className="bg-white/[0.04] p-3 rounded-2xl border border-white/5">
                    <div className="flex justify-between items-center text-xs mb-1.5">
                      <span className="font-semibold text-slate-300">ความคืบหน้าการเรียน</span>
                      <span className="font-bold text-teal-300">{course.completedModules}/{course.totalModules} บทเรียน</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full transition-all duration-500 shadow-xs" 
                        style={{ width: `${(course.completedModules / course.totalModules) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Quiz Rules & Limits (Rule #2) */}
                  <div className="bg-pink-950/30 p-3 rounded-2xl border border-pink-500/30 space-y-1.5 backdrop-blur-xs">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-pink-300">
                        <Clock className="w-3.5 h-3.5 text-pink-400" />
                        <span>แบบฝึกหัดท้ายบท (จำกัดเวลา {course.quizAttempts.timeLimitMinutes} นาที)</span>
                      </div>
                      <span className="text-[10px] font-bold bg-pink-500/20 text-pink-200 px-2 py-0.5 rounded-md border border-pink-500/30">
                        ใช้ไป {course.quizAttempts.used}/{course.quizAttempts.max} ครั้ง
                      </span>
                    </div>
                    <p className="text-[11px] text-pink-200/80 leading-snug">
                      *ก่อนทำโปรดอ่านคำชี้แจง ระบบจะตัดเวลาและบันทึกผลทันทีที่เริ่มทำ
                    </p>
                  </div>

                  {/* Essay Notice (Rule #3) */}
                  {course.hasEssay && (
                    <div className="bg-sky-950/30 p-3 rounded-2xl border border-sky-500/30 space-y-2 backdrop-blur-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[10px] font-bold text-sky-300 uppercase tracking-wider">
                            งานข้อเขียน Essay (ระบบล็อก Paste)
                          </div>
                          <div className="text-xs font-bold text-white mt-0.5">
                            {course.essayTitle}
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            กำหนดส่ง: {course.essayDeadline}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={onOpenEssaySimulator}
                        className="w-full py-2 px-3 bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-sky-600/20 border border-white/10"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>ทดลองพิมพ์ตอบใน Essay Simulator</span>
                      </button>
                    </div>
                  )}

                  {/* Course Materials & Download Expiry (Rule #4) */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-200">เอกสาร & สไลด์ (ดาวน์โหลดได้ถึง {ANNOUNCEMENT_META.endDate})</span>
                    </div>

                    <div className="space-y-1.5">
                      {course.materials.map((mat) => {
                        const isDownloaded = downloadedList[mat.id];
                        return (
                          <div 
                            key={mat.id}
                            className="bg-white/[0.04] p-2.5 rounded-xl border border-white/5 flex items-center justify-between gap-2 backdrop-blur-xs"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {mat.type === 'video' ? (
                                <Video className="w-4 h-4 text-purple-400 flex-shrink-0" />
                              ) : mat.type === 'sheet' ? (
                                <FileSpreadsheet className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              ) : (
                                <FileText className="w-4 h-4 text-pink-400 flex-shrink-0" />
                              )}
                              <div className="truncate">
                                <div className="text-xs text-slate-200 font-medium truncate">{mat.title}</div>
                                <div className="text-[10px] text-slate-400">{mat.size} • หมดเขต {mat.downloadExpiry}</div>
                              </div>
                            </div>

                            <button
                              onClick={() => handleDownload(mat)}
                              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all flex-shrink-0 ${
                                isDownloaded
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 hover:text-cyan-300 border border-white/10'
                              }`}
                            >
                              {isDownloaded ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                  <span className="text-[10px]">บันทึกแล้ว</span>
                                </>
                              ) : (
                                <>
                                  <Download className="w-3.5 h-3.5" />
                                  <span className="text-[10px]">ดาวน์โหลด</span>
                                </>
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
