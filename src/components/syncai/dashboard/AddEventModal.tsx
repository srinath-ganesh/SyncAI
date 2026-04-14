import React, { useState, useEffect } from "react";
import { Clock, Check, AlertCircle } from "lucide-react";
import { calendarService } from "@/service";

interface AddEventModalProps {
  onClose: () => void;
  onSuccess?: () => void;
  initialDate?: string;
}

const AddEventModal: React.FC<AddEventModalProps> = ({ onClose, onSuccess, initialDate }) => {
  const now = new Date();
  
  const toDisplay = (d: Date, isToday: boolean) => {
    const dayStr = d.toLocaleDateString('en-US', { weekday: 'short' });
    const monthStr = d.toLocaleDateString('en-US', { month: 'short' });
    const dateNum = d.getDate();
    return isToday ? `Today, ${monthStr} ${dateNum}` : `${dayStr}, ${monthStr} ${dateNum}`;
  };

  const getDays = () => {
    const arr = [];
    for (let i = 0; i < 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i);
        arr.push({ display: toDisplay(d, i === 0), dateObj: d });
    }
    return arr;
  };

  const formatTimeParts = (d: Date) => {
    let h = d.getHours();
    const m = d.getMinutes().toString().padStart(2, '0');
    const p = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return { h: h.toString().padStart(2, '0'), m, p };
  };

  const days = getDays();
  const futureStart = new Date(now.getTime() + 5 * 60000);
  const futureEnd = new Date(futureStart.getTime() + 30 * 60000);
  const startDefaults = formatTimeParts(futureStart);
  const endDefaults = formatTimeParts(futureEnd);

  const [title, setTitle] = useState("");
  const [selectedDayIdx, setSelectedDayIdx] = useState(() => {
     if (initialDate && !initialDate.includes("Today")) {
        const dayNum = initialDate.match(/\d+/)?.[0];
        if (dayNum) {
            const idx = days.findIndex(d => d.display.endsWith(` ${dayNum}`));
            return idx !== -1 ? idx : 0;
        }
     }
     return 0;
  });
  
  const [startTime, setStartTime] = useState(startDefaults);
  const [endTime, setEndTime] = useState(endDefaults);
  const [eventType, setEventType] = useState<"focus" | "class" | "meeting" | "personal">("focus");
  const [duration, setDuration] = useState(30);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const sMins = toMins(startTime);
    const eMins = toMins(endTime);
    
    if (!title.trim()) {
       setError("Description is required");
    } else if (selectedDayIdx === 0) {
       const nowMins = now.getHours() * 60 + now.getMinutes();
       if (sMins < nowMins - 1) {
          setError("Cannot schedule in the past");
       } else if (eMins <= sMins) {
          setError("End must follow Start");
       } else {
          setError(null);
       }
    } else {
       if (eMins <= sMins) {
          setError("End must follow Start");
       } else {
          setError(null);
       }
    }
    setDuration(eMins > sMins ? eMins - sMins : 0);
  }, [startTime, endTime, selectedDayIdx, title]);

  function toMins(t: { h: string, m: string, p: string }) {
    let h = parseInt(t.h) || 0;
    if (t.p === "PM" && h !== 12) h += 12;
    if (t.p === "AM" && h === 12) h = 0;
    return h * 60 + (parseInt(t.m) || 0);
  }

  const handleCreateEvent = async () => {
    if (error || isSubmitting) return;
    if (error) return;
    
    setIsSubmitting(true);
    try {
      const targetDate = days[selectedDayIdx].dateObj;
      
      const buildISO = (time: {h: string, m: string, p: string}) => {
        let h = parseInt(time.h);
        if (time.p === "PM" && h !== 12) h += 12;
        if (time.p === "AM" && h === 12) h = 0;
        const d = new Date(targetDate);
        d.setHours(h, parseInt(time.m), 0, 0);
        return d.toISOString();
      };

      await calendarService.createEvent({
        title,
        description: `Manual block: ${title}`,
        start_time: buildISO(startTime),
        end_time: buildISO(endTime),
        all_day: false,
        event_type: eventType
      });
      
      onSuccess?.();
      onClose();
      // Optional: window.location.reload() or a context refresh to show the new event
    } catch (err) {
      setError("Failed to save event. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div className="mb-6 flex justify-between items-center px-1">
        <div>
           <h2 className="text-lg font-bold text-slate-800 tracking-tight">Add Event</h2>
           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">My Schedule</p>
        </div>
        <div className={`flex items-center gap-2 px-2.5 py-1 rounded-full text-[9px] font-black border transition-all ${error ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-emerald-50 border-emerald-100 text-emerald-600'}`}>
           <Clock size={10} />
           <span>{error ? "Invalid Time" : `${duration} Min Block`}</span>
        </div>
      </div>

      <div className="space-y-6">
        <div>
           <label className="text-[9px] font-bold uppercase tracking-widest text-slate-400 block mb-2 px-1">Select Date</label>
           <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {days.map((d, i) => (
                 <button 
                  key={i}
                  onClick={() => setSelectedDayIdx(i)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-[10px] font-bold transition-all border ${selectedDayIdx === i ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-500/20' : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300'}`}
                 >
                    {d.display}
                 </button>
              ))}
           </div>
        </div>

        <div className="relative group">
          <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-2 px-1 group-focus-within:text-emerald-500 transition-colors">Event Description</label>
          <div className="relative flex items-center">
             <div className="absolute left-4 text-slate-300 group-focus-within:text-emerald-500 transition-all scale-90 group-focus-within:scale-110">
                <Check size={16} strokeWidth={3} />
             </div>
             <input 
               type="text" 
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               placeholder="What are we working on?" 
               className="w-full bg-[#fcfbf9] border border-slate-100 hover:border-slate-200 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-bold text-slate-800 outline-none focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 transition-all shadow-sm placeholder:text-slate-300 placeholder:font-medium"
             />
          </div>
        </div>

        <div>
           <label className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-2 px-1">Block Type</label>
           <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'focus', label: 'Focus', color: 'bg-emerald-500' },
                { id: 'class', label: 'Class', color: 'bg-blue-500' },
                { id: 'meeting', label: 'Meeting', color: 'bg-amber-500' },
                { id: 'personal', label: 'Personal', color: 'bg-slate-400' }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setEventType(t.id as any)}
                  className={`py-2 rounded-lg text-[9px] font-bold transition-all border flex flex-col items-center gap-1.5 ${eventType === t.id ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-50/50 border-transparent text-slate-400 hover:bg-slate-50'}`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${t.color} ${eventType === t.id ? 'scale-125' : 'opacity-40'}`} />
                  {t.label}
                </button>
              ))}
           </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50/50 border border-slate-100/60 grid grid-cols-2 gap-8 relative">
           <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-8 bg-slate-100" />
           <div className="flex flex-col items-center">
              <span className="text-[8px] font-bold uppercase tracking-widest text-slate-300 mb-3">Start Time</span>
              <div className="flex items-center gap-1.5">
                 <input value={startTime.h} onChange={(e) => setStartTime({...startTime, h: e.target.value.replace(/\D/g,'').slice(0,2)})} className="w-10 text-xl font-black text-slate-700 bg-transparent border-b border-slate-200 text-center outline-none focus:border-emerald-500" />
                 <span className="text-slate-200 font-light">:</span>
                 <input value={startTime.m} onChange={(e) => setStartTime({...startTime, m: e.target.value.replace(/\D/g,'').slice(0,2)})} className="w-10 text-xl font-black text-slate-700 bg-transparent border-b border-slate-200 text-center outline-none focus:border-emerald-500" />
                 <button onClick={() => setStartTime({...startTime, p: startTime.p === "AM" ? "PM" : "AM"})} className="ml-1 text-[8px] font-black px-1.5 py-1 rounded bg-white border border-slate-100 text-slate-400 hover:text-emerald-500 transition-colors uppercase">{startTime.p}</button>
              </div>
           </div>
           <div className="flex flex-col items-center">
              <span className="text-[8px] font-bold uppercase tracking-widest text-slate-300 mb-3">End Time</span>
              <div className="flex items-center gap-1.5">
                 <input value={endTime.h} onChange={(e) => setEndTime({...endTime, h: e.target.value.replace(/\D/g,'').slice(0,2)})} className="w-10 text-xl font-black text-slate-700 bg-transparent border-b border-slate-200 text-center outline-none focus:border-emerald-500" />
                 <span className="text-slate-200 font-light">:</span>
                 <input value={endTime.m} onChange={(e) => setEndTime({...endTime, m: e.target.value.replace(/\D/g,'').slice(0,2)})} className="w-10 text-xl font-black text-slate-700 bg-transparent border-b border-slate-200 text-center outline-none focus:border-emerald-500" />
                 <button onClick={() => setEndTime({...endTime, p: endTime.p === "AM" ? "PM" : "AM"})} className="ml-1 text-[8px] font-black px-1.5 py-1 rounded bg-white border border-slate-100 text-slate-400 hover:text-emerald-500 transition-colors uppercase">{endTime.p}</button>
              </div>
           </div>
        </div>

        {error && (
           <div className="flex items-center gap-2 px-4 py-2 bg-rose-50/50 rounded-xl text-[10px] font-bold text-rose-500 animate-in slide-in-from-top-1">
              <AlertCircle size={12} />
              {error}
           </div>
        )}

        <button 
          onClick={handleCreateEvent}
          disabled={!!error || isSubmitting || !title.trim()}
          className={`w-full py-3.5 rounded-xl text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-lg transition-all flex items-center justify-center gap-2 mt-2 ${error || isSubmitting || !title.trim() ? 'bg-slate-300 cursor-not-allowed shadow-none' : 'bg-emerald-600 shadow-emerald-500/20 hover:bg-emerald-500 active:scale-[0.98]'}`}
        >
           {isSubmitting ? (
             <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
           ) : (
             <Check size={14} strokeWidth={3} />
           )}
           {isSubmitting ? "Saving..." : "Add Event"}
        </button>
      </div>
    </div>
  );
};

export default AddEventModal;
