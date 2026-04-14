import React, { useState } from "react";
import { Plus, AlertTriangle, Activity, Calendar as CalendarIcon, Clock } from "lucide-react";

interface HorizonEvent {
  id: string;
  title: string;
  course: string;
  due_date: string;
  priority: string;
  score?: number;
  daysFromNow: number;
}

interface HorizonTimelineProps {
  events: HorizonEvent[];
  onAddEvent: () => void;
}

const HorizonTimeline: React.FC<HorizonTimelineProps> = ({ events, onAddEvent }) => {
  const HORIZON_DAYS = 14;

  const timelineDays = Array.from({ length: HORIZON_DAYS }, (_, i) => {
    const dayEvents = events.filter(e => e.daysFromNow === i);
    const dayScore = dayEvents.reduce((acc, curr) => acc + (curr.score || 30), 0);
    return { dayIndex: i, events: dayEvents, totalWorkload: dayScore };
  });

  const isHeavyWeek = timelineDays.some(d => d.totalWorkload > 120);

  return (
    <div className="w-full h-full flex flex-col pt-2">
      <div className="flex items-center justify-between mb-8 px-2">
        <div>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight">14-Day Outlook</h2>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">Upcoming Deadlines & Workload</p>
        </div>
        <button
          onClick={onAddEvent}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-colors shadow-sm"
        >
          <Plus size={14} strokeWidth={2.5} />
          Add Event
        </button>
      </div>

      {/* The Timeline Tracker */}
      <div className="flex-1 min-h-[350px] relative mt-4 overflow-x-auto custom-scrollbar pb-4">
        <div className="flex items-start gap-4 h-full min-w-max px-2">
          {timelineDays.map((day) => {
            const isToday = day.dayIndex === 0;
            const hasEvents = day.events.length > 0;
            
            // Format the date label
            const dateObj = new Date();
            dateObj.setDate(dateObj.getDate() + day.dayIndex);
            const dateLabel = isToday ? "Today" : dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

            return (
              <div key={day.dayIndex} className="relative flex flex-col w-[220px] shrink-0 h-full">
                
                {/* Date Header */}
                <div className={`py-3 px-4 border-b-2 mb-4 ${isToday ? 'border-emerald-500' : 'border-slate-200'}`}>
                  <span className={`text-xs font-bold uppercase tracking-widest ${isToday ? 'text-emerald-600' : 'text-slate-500'}`}>
                    {dateLabel}
                  </span>
                </div>

                {/* Event Cards */}
                <div className="flex-1 space-y-3">
                  {!hasEvents ? (
                     <div className="text-center py-6 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">Clear</span>
                     </div>
                  ) : (
                    day.events.map((ev, i) => (
                      <div key={i} className={`p-4 rounded-xl border shadow-sm ${ev.priority === 'critical' ? 'bg-rose-50 border-rose-200' : 'bg-white border-slate-200'}`}>
                        <div className="flex justify-between items-start mb-2">
                          <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${ev.priority === 'critical' ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-500'}`}>
                            {ev.priority}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800 leading-snug break-words mb-2">{ev.title}</h4>
                        <div className="flex items-center gap-2">
                           <CalendarIcon size={12} className="text-slate-400" />
                           <span className="text-[10px] font-semibold text-slate-500 uppercase">{ev.course}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Summary */}
      <div className="px-2 mt-6 flex items-center justify-start border-t border-slate-100 pt-6">
         {isHeavyWeek ? (
           <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50">
             <AlertTriangle size={16} className="text-rose-500" strokeWidth={2.5}/>
             <div>
               <span className="block text-xs font-bold text-rose-700">Heavy Week Ahead</span>
               <span className="block text-[10px] font-semibold text-rose-500/80 mt-0.5">Multiple high-priority deadlines are clustering. Plan time accordingly.</span>
             </div>
           </div>
         ) : (
           <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border border-emerald-200 bg-emerald-50">
             <Activity size={16} className="text-emerald-500" strokeWidth={2.5}/>
             <div>
               <span className="block text-xs font-bold text-emerald-700">Workload Manageable</span>
               <span className="block text-[10px] font-semibold text-emerald-500/80 mt-0.5">Your upcoming schedule is balanced. No immediate bottlenecks detected.</span>
             </div>
           </div>
         )}
      </div>

    </div>
  );
};

export default HorizonTimeline;
