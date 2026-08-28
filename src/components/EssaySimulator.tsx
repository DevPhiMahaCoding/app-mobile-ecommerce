import React, { useState, useEffect } from 'react';
import { 
  Laptop, 
  Ban, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  RotateCcw, 
  Send, 
  Sparkles,
  Info,
  ShieldCheck,
  FileText
} from 'lucide-react';

interface EssaySimulatorProps {
  onSuccessChecklist?: () => void;
}

export const EssaySimulator: React.FC<EssaySimulatorProps> = ({ onSuccessChecklist }) => {
  const [text, setText] = useState<string>('');
  const [pasteAttempts, setPasteAttempts] = useState<number>(0);
  const [showPasteAlert, setShowPasteAlert] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(1800); // 30 mins
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isTyping, setIsTyping] = useState<boolean>(false);

  // Timer simulation
  useEffect(() => {
    if (submitted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [submitted]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    setPasteAttempts((prev) => prev + 1);
    setShowPasteAlert(true);
    setTimeout(() => {
      setShowPasteAlert(false);
    }, 3500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitted(true);
    if (onSuccessChecklist) {
      onSuccessChecklist();
    }
  };

  const resetTest = () => {
    setText('');
    setSubmitted(false);
    setPasteAttempts(0);
    setShowPasteAlert(false);
    setSecondsLeft(1800);
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;

  return (
    <div className="w-full max-w-md mx-auto space-y-4">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-sky-800/80 via-blue-800/80 to-indigo-800/80 rounded-3xl p-4 text-white shadow-xl shadow-blue-950/40 relative overflow-hidden border border-white/15 backdrop-blur-xl">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-4 -translate-y-4">
          <Laptop className="w-36 h-36" />
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-sky-200 mb-2 border border-white/10">
            <Ban className="w-3.5 h-3.5 text-pink-400" />
            <span>จำลองระบบตามข้อกำหนดข้อที่ 3</span>
          </div>
          <h2 className="text-xl font-bold font-heading">
            ระบบฝึกหัด & กล่อง Essay
          </h2>
          <p className="text-xs text-sky-100/90 mt-1 leading-relaxed">
            ทดสอบพิมพ์ตอบข้อเขียนในระบบจริง ซึ่งถูกตั้งค่าความปลอดภัย <span className="underline font-bold text-amber-300">ไม่อนุญาตให้คัดลอกและวาง</span>
          </p>
        </div>
      </div>

      {/* Security notice card */}
      <div className="bg-amber-950/40 rounded-2xl p-3.5 border border-amber-500/30 flex items-start gap-3 text-amber-200 shadow-md backdrop-blur-md">
        <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed">
          <span className="font-bold text-amber-300">กติกากล่องข้อสอบ Essay: </span>
          ระบบปิดกั้นคำสั่ง Paste (Ctrl+V / Cmd+V / คลิกขวาวาง) เพื่อประเมินความสามารถการเรียบเรียงของนักศึกษาด้วยตนเอง
        </div>
      </div>

      {/* Paste Alert Warning Banner when student tries to paste */}
      {showPasteAlert && (
        <div className="bg-gradient-to-r from-rose-600 to-pink-600 text-white p-3 rounded-2xl shadow-xl shadow-rose-950/50 border border-white/20 flex items-center gap-3 animate-bounce backdrop-blur-md">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <Ban className="w-5 h-5 text-white stroke-[3]" />
          </div>
          <div className="flex-1 min-w-0 text-xs">
            <div className="font-bold">ไม่อนุญาตให้คัดลอกและวางข้อความ !</div>
            <div className="text-[11px] text-pink-100">
              กรุณาพิมพ์ตอบด้วยตนเองตามข้อกำหนดข้อที่ 3 (ตรวจพบความพยายามวาง: {pasteAttempts} ครั้ง)
            </div>
          </div>
        </div>
      )}

      {/* Exam Simulation Container */}
      <div className="bg-white/[0.04] rounded-3xl p-4 shadow-xl border border-white/10 space-y-3 backdrop-blur-md">
        {/* Status Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-slate-200">
            <FileText className="w-4 h-4 text-sky-400" />
            <span>คำถามข้อที่ 1: การสื่อสารเชิงบูรณาการ</span>
          </div>

          <div className="flex items-center gap-1 font-mono font-bold px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
            <Clock className="w-3.5 h-3.5" />
            <span>{formatTime(secondsLeft)}</span>
          </div>
        </div>

        {/* Question Prompt */}
        <div className="bg-white/[0.04] p-3 rounded-xl border border-white/5 text-xs text-slate-200 leading-relaxed font-medium">
          <span className="font-bold text-sky-300">โจทย์: </span>
          ให้นักศึกษาอธิบายความสำคัญของการวางแผนการเรียนออนไลน์ในบล็อก 2 และยกตัวอย่างการบริหารเวลา 3 ประการ
        </div>

        {/* Essay Textarea with no-paste enforcement */}
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  setIsTyping(true);
                }}
                onPaste={handlePaste}
                rows={5}
                placeholder="พิมพ์คำตอบของคุณที่นี่ (ลองทดสอบกด Ctrl+V หรือ Paste เพื่อดูระบบล็อกข้อความ)..."
                className="w-full p-3.5 rounded-2xl bg-black/40 border border-white/10 focus:border-sky-400/70 focus:ring-2 focus:ring-sky-400/20 outline-hidden text-xs sm:text-sm text-slate-100 transition-all resize-none leading-relaxed placeholder:text-slate-500 shadow-inner"
              />

              {/* Paste Protection Watermark Badge */}
              <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/[0.08] text-slate-300 text-[10px] font-medium border border-white/10 backdrop-blur-xs">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span>Anti-Paste Active</span>
              </div>
            </div>

            {/* Counts & Indicators */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
              <div className="flex items-center gap-3">
                <span>คำ: <strong className="text-slate-200">{wordCount}</strong></span>
                <span>ตัวอักษร: <strong className="text-slate-200">{charCount}</strong></span>
              </div>
              <div>
                ความพยายามวาง: <strong className={pasteAttempts > 0 ? "text-pink-400 font-bold" : "text-slate-400"}>{pasteAttempts} ครั้ง</strong>
              </div>
            </div>

            {/* Quick Test Paste Button */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setPasteAttempts((prev) => prev + 1);
                  setShowPasteAlert(true);
                  setTimeout(() => setShowPasteAlert(false), 3500);
                }}
                className="py-2 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 text-[11px] font-semibold flex items-center gap-1.5 transition-all border border-white/10 hover:border-pink-500/30"
              >
                <Ban className="w-3.5 h-3.5 text-pink-400" />
                <span>ทดลองกด Paste จำลอง</span>
              </button>

              <button
                type="submit"
                disabled={!text.trim()}
                className="flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-1.5 transition-all border border-white/10"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ส่งคำตอบจำลอง</span>
              </button>
            </div>
          </form>
        ) : (
          /* Submission success state */
          <div className="bg-emerald-950/40 rounded-2xl p-4 border border-emerald-500/30 text-center space-y-2.5 backdrop-blur-md">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
            </div>
            <h4 className="text-base font-bold text-emerald-200 font-heading">
              ส่งคำตอบ Essay จำลองสำเร็จ !
            </h4>
            <p className="text-xs text-emerald-300/90 leading-relaxed max-w-xs mx-auto">
              คุณได้ทดสอบพิมพ์ด้วยตนเองตามข้อกำหนดข้อที่ 3 ครบถ้วน ได้รับการบันทึกลงใน Checklist เรียบร้อย
            </p>
            <div className="bg-black/30 rounded-xl p-3 text-left border border-white/10 text-xs text-slate-300">
              <div className="font-semibold text-slate-100 mb-1">คำตอบที่คุณพิมพ์:</div>
              <p className="text-slate-300 italic line-clamp-3 leading-relaxed">"{text}"</p>
            </div>

            <button
              onClick={resetTest}
              className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/30 transition-all border border-white/10"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ทดสอบใหม่อีกครั้ง</span>
            </button>
          </div>
        )}
      </div>

      {/* Tip footer */}
      <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
        <Info className="w-3.5 h-3.5 text-cyan-400" />
        <span>ข้อสอบจริงในระบบ Krirk Online จะนับเวลาถอยหลังและบันทึกอัตโนมัติ</span>
      </div>
    </div>
  );
};
