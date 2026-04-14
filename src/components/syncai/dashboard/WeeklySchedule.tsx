import React, { useState, useEffect } from "react";
import { Calendar, ChevronRight, ChevronDown, Sun, Clock } from "lucide-react";
import { calendarService } from "@/service";

interface ScheduleEvent {
  time: string;
  title: string;
  type: string;
}

interface ScheduleDay {
  day: string;
  date: string;
  events: ScheduleEvent[];
  isToday?: boolean;
}

interface WeeklyScheduleProps {
  openModal: (modalType: string, date?: string) => void;
  refreshKey?: number;
  heightClass?: string;
}

const WeeklySchedule: React.FC<WeeklyScheduleProps> = ({
  openModal,
  refreshKey,
  heightClass = ""
}) => {
  const [activeTab, setActiveTab] = useState<"today" | "week">("today");
  const [scheduleData, setScheduleData] = useState<ScheduleDay[]>([]);
  const [loading, setLoading] = useState(true);

  // FETCH REAL DATA
  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        setLoading(true);
        const events = await calendarService.getEvents();
        
        // Generate 7 days starting from today
        const days: ScheduleDay[] = [];
        const now = new Date();

        for (let i = 0; i < 7; i++) {
          const d = new Date(now);
          d.setDate(now.getDate() + i);
          
          const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
          const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
          
          // Filter events for this specific day
          const dayEvents = events.filter(ev => {
            const evDate = new Date(ev.start_time);
            return evDate.getDate() === d.getDate() && 
                   evDate.getMonth() === d.getMonth() &&
                   evDate.getFullYear() === d.getFullYear();
          }).map(ev => {
            const start = new Date(ev.start_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
            const end = ev.end_time ? new Date(ev.end_time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }) : "";
            return {
              time: end ? `${start} - ${end}` : start,
              title: ev.title,
              type: ev.event_type || 'personal'
            };
          });

          days.push({
            day: dayName,
            date: dateStr,
            events: dayEvents,
            isToday: i === 0
          });
        }
        setScheduleData(days);
      } catch (err) {
        console.error("Failed to load schedule:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSchedule();
  }, [refreshKey]); // Refresh if parent triggers refresh

  const todayData = scheduleData.find(d => d.isToday);

  return (
    <div className={`bg-white/60 backdrop-blur-md border border-slate-100/50 rounded-2xl overflow-hidden shadow-sm relative group flex flex-col ${heightClass}`}>
      <div className="absolute top-[-50%] right-[-50%] w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="p-6 flex justify-between items-center border-b border-slate-100/50 transition-all z-10 relative shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F9F8F6] border border-slate-100/50 flex items-center justify-center text-slate-700 shadow-sm transition-all group-hover:border-emerald-500/20 group-hover:text-emerald-600">
            <Calendar size={18} strokeWidth={2} />
          </div>
          <div>
            <h3 className="typography-card-title">Schedule</h3>
            <p className="typography-label mt-0.5">Upcoming Classes & Events</p>
          </div>
        </div>
      </div>

      <div className="p-0 flex flex-col flex-1 overflow-hidden">
          
          {/* Tab Navigation */}
          <div className="flex items-center gap-6 px-6 lg:px-8 border-b border-slate-100/50 bg-white/40 pt-4 shrink-0">
             <button 
                onClick={() => setActiveTab("today")}
                className={`pb-3 text-[11px] font-black uppercase tracking-widest transition-all border-b-2 flex items-center gap-2 ${activeTab === 'today' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
             >
                {activeTab === 'today' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                Today
             </button>
             <button 
                onClick={() => setActiveTab("week")}
                className={`pb-3 typography-label !tracking-widest transition-all border-b-2 ${activeTab === 'week' ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
             >
                This Week
             </button>
             <div className="ml-auto flex items-center gap-3 pb-3 opacity-80 group cursor-default">
                <div className="flex flex-col items-end">
                   <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.3)]" />
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-800">Calendar Synced</span>
                   </div>
                   <span className="text-[8px] font-bold text-slate-400 mt-0.5 tracking-tight">
                      {loading ? '---' : activeTab === 'today' 
                        ? `${todayData?.events.length || 0} items today` 
                        : `${scheduleData.reduce((acc, day) => acc + day.events.length, 0)} items this week`}
                   </span>
                </div>
             </div>
          </div>

          <div className="p-6 lg:p-8 bg-white/80 relative overflow-y-auto custom-scrollbar flex-1">
             
             {loading ? (
                <div className="flex flex-col items-center justify-center py-20 animate-pulse">
                   <div className="w-10 h-10 rounded-full bg-slate-100 mb-4" />
                   <div className="h-2 w-24 bg-slate-100 rounded-full" />
                </div>
             ) : (
             <>
             {/* TODAY TAB */}
             {activeTab === "today" && todayData && (
                <div className="max-w-2xl mx-auto py-2 h-full flex flex-col">
                   <div className="mb-8 pl-6 border-l-[3px] border-emerald-500/20 flex items-center justify-between">
                      <div>
                         <h2 className="text-xl font-bold tracking-tight text-slate-800">{todayData?.day}, {todayData?.date}</h2>
                         <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">Today's Sequence</p>
                      </div>
                      <button 
                         onClick={() => openModal('add-event', `Today, ${todayData.date}`)}
                         className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all"
                      >
                         <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                         Add Event
                      </button>
                   </div>

                   <div className="relative pl-6 space-y-4">
                      {/* Base timeline tracking line */}
                      <div className="absolute top-2 bottom-0 left-[7px] w-px bg-slate-100" />
                      
                      {todayData.events.length > 0 ? todayData.events.map((ev, i) => {
                         const isUrgent = ev.type === "deadline" || ev.type === "exam";
                         const timeParts = ev.time.split(" - ");
                         const startTime = timeParts[0] || "";
                         const endTime = timeParts[1] || "";
                         
                         return (
                            <div key={i} className="relative group">
                               <div className={`absolute -left-[23px] top-4 w-2.5 h-2.5 rounded-full border-2 border-white ring-4 ring-white z-10 transition-colors ${isUrgent ? 'bg-rose-400' : 'bg-slate-300'}`} />
                               <div className={`px-5 py-4 rounded-xl border transition-all duration-300 ${isUrgent ? 'bg-rose-50/30 border-rose-100/50' : 'bg-white border-slate-100 hover:border-slate-200'} flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6`}>
                                  
                                  <div className="shrink-0 w-32">
                                     <div className={`text-[10px] font-bold uppercase tracking-wider ${isUrgent ? 'text-rose-600' : 'text-slate-500'}`}>
                                        {startTime} {endTime && `— ${endTime}`}
                                     </div>
                                  </div>

                                  <div className="flex-1 w-full flex items-start justify-between">
                                     <div className={`text-sm font-semibold leading-snug ${isUrgent ? 'text-rose-900' : 'text-slate-700'}`}>
                                        {ev.title}
                                     </div>
                                     <div className={`hidden sm:block text-[9px] font-bold uppercase tracking-widest mt-0.5 ${isUrgent ? 'text-rose-400/80 bg-rose-50 px-2 py-0.5 rounded-md' : 'text-slate-300'}`}>
                                        {ev.type}
                                     </div>
                                  </div>
                               </div>
                            </div>
                         )
                      }) : (
                        <div className="flex flex-col items-center justify-center py-12 opacity-40">
                           <Sun size={24} className="text-slate-300 mb-2" />
                           <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Nothing Scheduled</span>
                        </div>
                      )}
                   </div>
                </div>
             )}

             {/* WEEK TAB */}
             {activeTab === "week" && (
                <div className="flex gap-4 overflow-x-auto pb-4 pt-2 h-full">
                  {scheduleData.map((day, idx) => {
                     return (
                     <div 
                        key={idx} 
                        className={`flex flex-col min-w-[200px] w-[200px] h-full rounded-2xl border transition-all relative ${day.isToday ? 'bg-emerald-50/20 border-emerald-500/30' : 'bg-white border-slate-100'}`}
                     >
                        {/* Day Header */}
                        <div className={`p-4 border-b border-slate-100/50 flex flex-col items-center shrink-0 ${day.isToday ? 'bg-emerald-500/5' : ''}`}>
                           <div className={`text-[9px] font-black uppercase tracking-[0.2em] ${day.isToday ? 'text-emerald-600' : 'text-slate-400'}`}>
                              {day.isToday ? 'Today' : day.day}
                           </div>
                           <div className={`text-xl font-bold tracking-tight ${day.isToday ? 'text-emerald-900' : 'text-slate-700'}`}>
                              {day.date}
                           </div>
                        </div>

                        {/* Scrollable Event List */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
                           {day.events.length > 0 ? day.events.map((ev, i) => {
                              const isUrgent = ev.type === "deadline" || ev.type === "exam";
                              return (
                                 <div 
                                    key={i} 
                                    className={`p-3 rounded-xl border text-[10px] leading-tight transition-all hover:translate-y-[-1px] ${isUrgent ? 'bg-rose-50 border-rose-100 text-rose-900 shadow-sm' : 'bg-white border-slate-100 shadow-sm'}`}
                                 >
                                    <div className={`font-black uppercase tracking-widest text-[8px] mb-1 opacity-60 ${isUrgent ? 'text-rose-600' : 'text-slate-400'}`}>
                                       {ev.time.split(" - ")[0]}
                                    </div>
                                    <div className="font-bold line-clamp-2">{ev.title}</div>
                                 </div>
                               )
                           }) : (
                              <div className="h-full flex flex-col items-center justify-center opacity-30 gap-2 pt-10">
                                 <Sun size={20} />
                                 <span className="text-[10px] font-bold uppercase tracking-widest">Clear</span>
                               </div>
                           )}
                        </div>

                        {/* Quick Action Footer */}
                        <div className="mt-auto p-2 border-t border-slate-50 flex items-center justify-center bg-white/50 backdrop-blur-sm rounded-b-2xl">
                           <button 
                              onClick={() => openModal("add-event", `${day.day}, ${day.date}`)}
                              className="w-full py-2 text-[9px] font-black uppercase tracking-widest text-emerald-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all flex items-center justify-center gap-1.5"
                           >
                              <span className="text-sm">+</span>
                              Add to Day
                           </button>
                        </div>
                     </div>
                  )})}
               </div>
             )}
             </>
             )}

          </div>
        </div>
    </div>
  );
};

export default WeeklySchedule;
