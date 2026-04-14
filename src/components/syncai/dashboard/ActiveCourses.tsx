import React, { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Bell,
  ExternalLink,
  ChevronRight,
  Database,
  Calculator,
  Atom,
  Gavel
} from "lucide-react";

interface CourseNotification {
  id: number;
  source: string;
  type: string;
  title: string;
  timestamp: string;
}

interface ActiveCoursesProps {
  activeCourses: any[];
  heightClass?: string;
}

const ActiveCourses: React.FC<ActiveCoursesProps> = ({ 
  activeCourses,
  heightClass = ""
}) => {
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<string>("all");

  const handleCourseClick = (courseId: number) => {
    if (expandedCourse === courseId) {
      setExpandedCourse(null);
    } else {
      setExpandedCourse(courseId);
      setActiveTab("all");
    }
  };

  const courseNotifications: { [key: number]: CourseNotification[] } = {
    101: [
      { id: 1, source: "Piazza", type: "post", title: "Question about Assignment 2", timestamp: "2025-04-13T14:30:00Z" },
      { id: 2, source: "Gradescope", type: "assignment", title: "Assignment 3 posted: due April 20", timestamp: "2025-04-12T09:15:00Z" },
      { id: 3, source: "Blackboard", type: "announcement", title: "Class canceled on Thursday", timestamp: "2025-04-11T16:45:00Z" },
    ],
    102: [
      { id: 4, source: "Piazza", type: "announcement", title: "Project groups formation", timestamp: "2025-04-13T11:20:00Z" },
      { id: 5, source: "Blackboard", type: "material", title: "Lecture slides uploaded", timestamp: "2025-04-10T15:30:00Z" },
    ],
    103: [
      { id: 6, source: "Gradescope", type: "grade", title: "Quiz 2 grades released", timestamp: "2025-04-12T10:00:00Z" },
    ],
    104: [],
  };

  const getNotificationIcon = (source: string) => {
    switch (source) {
      case "Piazza": return <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2"></div>;
      case "Gradescope": return <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></div>;
      case "Blackboard": return <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-2"></div>;
      default: return <div className="w-1.5 h-1.5 rounded-full bg-slate-200 mr-2"></div>;
    }
  };

  const getCourseIcon = (code: string) => {
    if (code.includes("CS")) return <Database size={16} />;
    if (code.includes("MATH")) return <Calculator size={16} />;
    if (code.includes("PHYS")) return <Atom size={16} />;
    if (code.includes("PHIL")) return <Gavel size={16} />;
    return <BookOpen size={16} />;
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const filterNotifications = (notifications: CourseNotification[]) => {
    if (activeTab === "all") return notifications;
    return notifications.filter((notification) => notification.source.toLowerCase() === activeTab);
  };

  return (
    <div className={`bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col ${heightClass}`}>
      <div className="px-6 py-5 flex justify-between items-center border-b border-slate-50 transition-all shrink-0 bg-white z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#F9F8F6] flex items-center justify-center text-emerald-600">
            <BookOpen size={18} strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-[13px] font-bold tracking-tight text-slate-900 uppercase tracking-wider">Active Classes</h3>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Connected Sources</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-semibold uppercase text-slate-300 tracking-wider">{activeCourses.length} {activeCourses.length === 1 ? 'Connection' : 'Connections'}</span>
        </div>
      </div>

      <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar flex-1">
          {activeCourses.map((course) => (
            <div key={course.id} className="group">
              <div
                className={`p-4 rounded-xl cursor-pointer transition-all border ${
                  expandedCourse === course.id 
                  ? "bg-[#F9F8F6] border-emerald-200/50" 
                  : "bg-white border-slate-100 hover:border-emerald-100/60"
                }`}
                onClick={() => handleCourseClick(course.id)}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-all ${expandedCourse === course.id ? "bg-white border-emerald-100/60 text-emerald-600" : "bg-[#F9F8F6] border-slate-100/50 text-slate-400"}`}>
                        {getCourseIcon(course.code)}
                    </div>
                    <div>
                      <h4 className={`text-[14px] font-bold tracking-tight ${expandedCourse === course.id ? "text-emerald-800" : "text-slate-800 group-hover:text-emerald-700 transition-colors"}`}>{course.code}</h4>
                      <p className={`text-[10px] font-semibold uppercase tracking-wider ${expandedCourse === course.id ? "text-emerald-600/70" : "text-slate-400"}`}>{course.title}</p>
                    </div>
                  </div>
                  {course.alerts > 0 && !expandedCourse && (
                    <div className="px-2 py-0.5 bg-emerald-500 text-white text-[9px] font-black rounded-md tracking-widest uppercase">
                      {course.alerts} Alerts
                    </div>
                  )}
                </div>
              </div>

              {expandedCourse === course.id && (
                <div className="mt-2 p-5 bg-[#F9F8F6]/30 border border-slate-100/50 rounded-xl">
                  <div className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-hide">
                    {["all", "piazza", "gradescope", "blackboard"].map((tab) => (
                      <button
                        key={tab}
                        className={`text-[9px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all ${
                          activeTab === tab
                            ? "bg-slate-800 text-white"
                            : "bg-white text-slate-400 border border-slate-100 hover:bg-slate-50"
                        }`}
                        onClick={(e) => { e.stopPropagation(); setActiveTab(tab); }}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {courseNotifications[course.id] &&
                    filterNotifications(courseNotifications[course.id]).length > 0 ? (
                      filterNotifications(courseNotifications[course.id]).map((n) => (
                        <div key={n.id} className="p-3 bg-white border border-slate-100/60 rounded-xl hover:border-emerald-100/60 transition-all group/note relative overflow-hidden">
                          <div className="flex justify-between items-start gap-4">
                            <div className="flex items-start gap-3">
                              <div className="mt-1 flex-shrink-0">{getNotificationIcon(n.source)}</div>
                              <div>
                                <p className="text-[12px] font-bold text-slate-800 leading-tight mb-1">{n.title}</p>
                                <div className="flex items-center gap-2">
                                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{n.source}</span>
                                  <span className="text-slate-200">/</span>
                                  <span className="text-[9px] font-semibold text-slate-400">{formatDate(n.timestamp)}</span>
                                </div>
                              </div>
                            </div>
                            <button className="text-slate-200 hover:text-slate-800 transition-all">
                              <ExternalLink size={12} strokeWidth={2} />
                            </button>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 bg-white/50 rounded-xl border border-dashed border-slate-100">
                          <p className="text-[10px] font-bold uppercase text-slate-300 tracking-wider">No active tasks found</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default ActiveCourses;
