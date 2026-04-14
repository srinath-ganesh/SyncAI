import { courseColorClass, getPriorityColor } from "@/utils/dashboardUtils";
import { AlertTriangle, BookOpen, Calendar, Clock, CheckCircle2, ChevronRight, Hash } from "lucide-react";
import { JSX, useMemo, useState } from "react";
import { formatTimeLeft } from "@/utils/dashboardUtils";

const DeadlinesModal = ({
  allDeadlines,
  getStatusIndicator,
}: {
  allDeadlines: any[];
  getStatusIndicator: (status: string) => JSX.Element;
}) => {
  const [modalFilter, setModalFilter] = useState<
    "all" | "upcoming" | "completed" | "overdue"
  >("all");

  const getDeadlineTypeIcon = (type: string) => {
    switch (type) {
      case "assignment":
        return <BookOpen size={14} className="text-blue-500" />;
      case "exam":
        return <AlertTriangle size={14} className="text-rose-500" />;
      case "project_deadline":
        return <Calendar size={14} className="text-emerald-500" />;
      case "personal":
        return <Hash size={14} className="text-slate-400" />;
      default:
        return <Clock size={14} className="text-slate-400" />;
    }
  };

  const filteredModalDeadlines = useMemo(() => {
    if (modalFilter === "all") return allDeadlines;
    const items = allDeadlines || [];
    if (modalFilter === "upcoming")
      return items.filter(
        (d: any) => d.status === "upcoming" || d.status === "pending" || d.status === "scheduled"
      );
    if (modalFilter === "completed")
      return items.filter((d: any) => d.status === "submitted" || d.status === "completed");
    if (modalFilter === "overdue")
      return items.filter((d: any) => d.status === "overdue" || d.status === "missed");
    return items;
  }, [modalFilter, allDeadlines]);

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      {/* Premium Filter Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-slate-50 rounded-xl mb-8 w-fit border border-slate-100">
        {[
          { id: 'all', label: 'All' },
          { id: 'upcoming', label: 'Upcoming' },
          { id: 'completed', label: 'Done' },
          { id: 'overdue', label: 'Overdue' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setModalFilter(tab.id as any)}
            className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
              modalFilter === tab.id
                ? "bg-white text-slate-900 shadow-sm border border-slate-200/50"
                : "text-slate-400 hover:text-slate-600 border border-transparent"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filteredModalDeadlines.length === 0 ? (
          <div className="py-20 flex flex-col items-center justify-center opacity-30 grayscale">
             <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <CheckCircle2 size={32} strokeWidth={1} />
             </div>
             <p className="text-[10px] font-black uppercase tracking-[0.3em]">Clear Slate</p>
          </div>
        ) : (
          filteredModalDeadlines.map((deadline: any, idx: number) => {
            const isUrgent = deadline.priority === 'high' || deadline.priority === 'critical';
            const isDone = deadline.status === 'submitted' || deadline.status === 'completed';
            
            return (
              <div
                key={`modal-${deadline.id}-${idx}`}
                className={`group relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
                  isDone ? 'bg-slate-50/50 border-slate-100 opacity-60' : 
                  isUrgent ? 'bg-rose-50/30 border-rose-100/50' : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                }`}
              >
                {/* Type Icon Container */}
                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center border transition-all ${
                   isDone ? 'bg-slate-100 border-slate-200' : 
                   isUrgent ? 'bg-white border-rose-200 text-rose-500 shadow-sm' : 'bg-[#F9F8F6] border-slate-100 group-hover:border-emerald-200'
                }`}>
                   {isDone ? <CheckCircle2 size={16} className="text-slate-400" /> : getDeadlineTypeIcon(deadline.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                   <div className="flex items-center gap-2 mb-0.5">
                      <h4 className={`text-sm font-bold tracking-tight truncate ${isDone ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                        {deadline.title}
                      </h4>
                      {deadline.course && (
                        <span className="text-[8px] font-black uppercase tracking-widest text-slate-400/70 border border-slate-100 px-1.5 py-0.5 rounded-md shrink-0">
                           {deadline.course}
                        </span>
                      )}
                   </div>
                   
                   <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                         <Clock size={10} className="text-slate-400" />
                         <span className="text-[10px] font-bold text-slate-400">
                           {deadline.due_date ? new Date(deadline.due_date).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : "No Date"}
                         </span>
                      </div>
                      <span className={`text-[9px] font-black uppercase tracking-widest ${isUrgent ? 'text-rose-500' : 'text-slate-300'}`}>
                         {deadline.priority}
                      </span>
                   </div>
                </div>

                {/* Action Decorator */}
                <div className="shrink-0 transition-transform group-hover:translate-x-1">
                   <ChevronRight size={16} className="text-slate-200 group-hover:text-emerald-400" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default DeadlinesModal;
