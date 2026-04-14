import React from "react";
import { Clock, CheckCircle2, AlertTriangle, Activity, ChevronRight, Zap } from "lucide-react";

interface PriorityDeadlinesProps {
  deadlines: any[];
  toggleSection: (section: string) => void;
  expandedSections: { [key: string]: boolean };
  openModal: () => void;
  courseColorClass: (course: string) => string;
  getStatusIndicator: (status: string) => React.ReactNode;
  getPriorityColor: (priority: string) => string;
}

const PriorityDeadlines: React.FC<PriorityDeadlinesProps> = ({
  deadlines,
  toggleSection,
  expandedSections,
  openModal,
  courseColorClass,
  getStatusIndicator,
  getPriorityColor,
}) => {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
      <div
        className="px-6 py-5 flex justify-between items-center cursor-pointer border-b border-slate-50 hover:bg-slate-50/50 transition-all"
        onClick={() => toggleSection("priorities")}
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#F9F8F6] flex items-center justify-center text-emerald-600">
            <Zap size={18} strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-[13px] font-bold tracking-tight text-slate-900 uppercase tracking-wider">Needs Action</h3>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Priority Items</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold uppercase text-slate-300 tracking-wider">{deadlines.length} Actions</span>
          <ChevronRight size={16} className="text-slate-300" />
        </div>
      </div>

      {expandedSections.priorities && (
        <div className="p-5 space-y-4">
          {deadlines.length > 0 ? (
            deadlines.map((deadline) => (
              <div
                key={deadline.id}
                className="p-5 bg-[#F9F8F6]/50 border border-slate-100/50 rounded-xl hover:border-emerald-200/50 transition-all group"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="mt-1">
                      <div className={`w-2.5 h-2.5 rounded-full border border-white shadow-sm ${courseColorClass(deadline.course)}`}></div>
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-slate-800 tracking-tight mb-1 group-hover:text-emerald-700 transition-colors">{deadline.title}</h4>
                      <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        <span className="text-slate-600 tracking-normal">{deadline.course}</span>
                        <div className="w-1 h-1 rounded-full bg-slate-200"></div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <Clock size={12} strokeWidth={2} />
                          Due {deadline.due_date}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Dynamic Intelligence Engine Badge */}
                    <div className={`px-3 py-1 flex items-center gap-1.5 rounded-md border text-[9px] font-bold uppercase tracking-wider ${getPriorityColor(deadline.priority)} ${deadline.priority?.toLowerCase() === 'critical' ? 'shadow-[0_0_10px_rgba(225,29,72,0.2)] border-rose-200 bg-rose-50' : ''}`}>
                      <span>{deadline.priority}</span>
                    </div>
                    <div className="opacity-60">
                        {getStatusIndicator(deadline.status)}
                    </div>
                    <ChevronRight size={14} className="text-slate-200" />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-100">
              <p className="text-[10px] font-bold uppercase text-slate-300 tracking-wider">No Priority Items</p>
            </div>
          )}
          
          <button
              onClick={openModal}
              className="w-full py-3 text-center text-[10px] font-bold text-slate-800 uppercase tracking-wider bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-all"
          >
              Activity History
          </button>
        </div>
      )}
    </div>
  );
};

export default PriorityDeadlines;
