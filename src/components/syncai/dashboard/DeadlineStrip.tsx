import React from "react";
import { Clock, ChevronRight, BookOpen, AlertTriangle, Calendar, Hash } from "lucide-react";
import { formatTimeLeft } from "@/utils/dashboardUtils";

interface Deadline {
  id: string;
  title: string;
  course: string;
  due_date: string;
  priority: string;
  type?: string;
  status: string;
}

interface DeadlineStripProps {
  deadlines: Deadline[];
  onOpenDeadlines: () => void;
  heightClass?: string;
}

const DeadlineStrip: React.FC<DeadlineStripProps> = ({ deadlines, onOpenDeadlines, heightClass }) => {
  const getDeadlineTypeIcon = (type?: string) => {
    switch (type) {
      case "assignment":
        return <BookOpen size={12} className="text-blue-500" />;
      case "exam":
        return <AlertTriangle size={12} className="text-rose-500" />;
      case "project_deadline":
        return <Calendar size={12} className="text-emerald-500" />;
      case "personal":
        return <Hash size={12} className="text-slate-400" />;
      default:
        return <Clock size={12} className="text-slate-400" />;
    }
  };

  // Filter for upcoming only, and sort by date
  const upcomingDeadlines = deadlines
    .filter(d => d.status !== 'completed' && d.status !== 'submitted')
    .sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())
    .slice(0, 10);

  return (
    <div className={`bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col ${heightClass}`}>
      {/* Systemic Header */}
      <div className="px-6 py-5 flex justify-between items-center border-b border-slate-50 shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#F9F8F6] flex items-center justify-center text-slate-400">
            <Calendar size={18} strokeWidth={2} />
          </div>
          <div>
            <h3 className="typography-header">Horizon Scan</h3>
            <p className="typography-label text-slate-400 mt-0.5">Upcoming Deadlines</p>
          </div>
        </div>
        <button 
          onClick={onOpenDeadlines}
          className="group flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-slate-900 transition-colors"
        >
          Activity History
          <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Horizon Body */}
      <div className="relative flex-1 min-h-0 bg-[#F9F8F6]/30">
        {/* The Timeline Track - Subtle line across the center */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-slate-100 -translate-y-1/2 pointer-events-none" />
        
        <div className="flex gap-6 overflow-x-auto h-full px-6 py-8 custom-scrollbar snap-x items-center">
          {upcomingDeadlines.length > 0 ? (
            upcomingDeadlines.map((deadline) => {
              const date = new Date(deadline.due_date);
              const isToday = new Date().toDateString() === date.toDateString();
              const isUrgent = deadline.priority === 'high' || deadline.priority === 'critical';

              return (
                <div 
                  key={deadline.id}
                  className={`
                    flex-none w-[200px] h-[190px] p-5 rounded-2xl border transition-all snap-start flex flex-col justify-between group/card
                    ${isUrgent 
                      ? 'bg-white border-rose-100 shadow-sm hover:border-rose-300' 
                      : 'bg-white border-slate-100 shadow-sm hover:border-emerald-200'}
                  `}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`text-[8px] font-black uppercase tracking-[0.2em] ${isUrgent ? 'text-rose-500' : 'text-slate-400'}`}>
                        {deadline.course || "General"}
                      </span>
                      {isToday && (
                        <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                      )}
                    </div>
                    
                    <h4 className="text-[14px] font-bold text-slate-900 tracking-tight leading-snug line-clamp-3 group-hover/card:text-emerald-900 transition-colors">
                      {deadline.title}
                    </h4>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-black uppercase tracking-widest text-slate-300 mb-0.5">Due</span>
                      <span className={`text-[11px] font-bold ${isUrgent ? 'text-rose-600' : 'text-slate-600'}`}>
                        {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    
                    <div className={`p-1.5 rounded-lg border ${isUrgent ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-slate-50 border-slate-100 text-slate-400 opacity-40'}`}>
                      {getDeadlineTypeIcon(deadline.type)}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="w-full h-32 flex items-center justify-center border border-dashed border-slate-200 rounded-2xl bg-white/50 m-6">
              <p className="text-[10px] font-bold uppercase text-slate-200 tracking-widest">No upcoming deadlines detected</p>
            </div>
          )}
        </div>
        
        {/* Subtle Horizontal Gradient Scrims for Depth */}
        <div className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-[#F9F8F6] to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-[#F9F8F6] to-transparent pointer-events-none" />
      </div>
    </div>
  );
};

export default DeadlineStrip;
