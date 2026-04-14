"use client";
import React, { useState, useEffect } from "react";
import {
  Clock,
  AlertTriangle,
  CheckCircle,
  Activity,
  X,
  Bell,
  Users,
  Target,
  CalendarRange,
  Loader2,
} from "lucide-react";
import {
  ActiveCourses,
  DeadlinesModal,
  WeeklySchedule,
  SemesterSummary,
  HorizonTimeline,
  AddEventModal,
  DeadlineStrip,
} from "@/components/syncai/dashboard";
import { getPriorityColor } from "@/utils/dashboardUtils";
import { profileService, calendarService } from "@/service";
import { toast } from "sonner";
import { DashboardSkeleton } from "@/components/syncai/Skeleton";

interface WorkspaceItem {
  id: string;
  title: string;
  tier: string;
  score: number;
  due_date?: string | null;
  course_id?: string | null;
  task_state?: string;
  why_surfaced?: string[];
  deadline_day_message?: string | null;
  linked_calendar_event_id?: string | null;
  planned_start_time?: string | null;
  planned_end_time?: string | null;
  planned_window_summary?: string | null;
  suggested_block_start?: string | null;
  suggested_block_end?: string | null;
  suggested_duration_minutes?: number | null;
  suggested_slot_summary?: string | null;
  suggested_recovery_headline?: string | null;
  suggested_recovery_detail?: string | null;
}

function isLikelyUuid(s: string | null | undefined): boolean {
  if (!s || s === "General") return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
}

const toWorkspaceItem = (value: Record<string, unknown>): WorkspaceItem => {
  const cid = value.course_id as string | null | undefined;
  return {
    id: String(value.id ?? "unknown"),
    title: String(value.title ?? "Untitled"),
    tier: String(value.tier ?? "low"),
    score: Number(value.score ?? 0),
    due_date: (value.due_date as string | null | undefined) ?? null,
    course_id: cid ?? null,
    task_state: (value.task_state as string | undefined) ?? "unplanned",
    why_surfaced: Array.isArray(value.why_surfaced)
      ? value.why_surfaced.map((r) => String(r))
      : [],
    deadline_day_message: (value.deadline_day_message as string | null | undefined) ?? null,
    linked_calendar_event_id: (value.linked_calendar_event_id as string | null | undefined) ?? null,
    planned_start_time: (value.planned_start_time as string | null | undefined) ?? null,
    planned_end_time: (value.planned_end_time as string | null | undefined) ?? null,
    planned_window_summary: (value.planned_window_summary as string | null | undefined) ?? null,
    suggested_block_start: (value.suggested_block_start as string | null | undefined) ?? null,
    suggested_block_end: (value.suggested_block_end as string | null | undefined) ?? null,
    suggested_duration_minutes:
      typeof value.suggested_duration_minutes === "number"
        ? value.suggested_duration_minutes
        : null,
    suggested_slot_summary: (value.suggested_slot_summary as string | null | undefined) ?? null,
    suggested_recovery_headline: (value.suggested_recovery_headline as string | null | undefined) ?? null,
    suggested_recovery_detail: (value.suggested_recovery_detail as string | null | undefined) ?? null,
  };
};

const Dashboard = () => {
  const [isContentLoading, setIsContentLoading] = useState(true);
  const [allDeadlines, setAllDeadlines] = useState<Array<Record<string, unknown>>>([]);
  const [totalDeadlines, setTotalDeadlines] = useState<number>(0);
  const [needsAction, setNeedsAction] = useState<WorkspaceItem[]>([]);
  const [plannedItems, setPlannedItems] = useState<WorkspaceItem[]>([]);
  const [resyncItems, setResyncItems] = useState<WorkspaceItem[]>([]);
  const [focusNow, setFocusNow] = useState<WorkspaceItem | null>(null);
  const [updates, setUpdates] = useState<WorkspaceItem[]>([]);
  const [opportunities, setOpportunities] = useState<WorkspaceItem[]>([]);
  const [activeCoursesData, setActiveCoursesData] = useState<Array<Record<string, unknown>>>([]);
  const [scheduleRefreshKey, setScheduleRefreshKey] = useState(0);
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<"needsAction" | "planned" | "resync">("needsAction");
  const [resolvingEventId, setResolvingEventId] = useState<string | null>(null);
  const [resyncingEventId, setResyncingEventId] = useState<string | null>(null);
  const [planningAssignmentId, setPlanningAssignmentId] = useState<string | null>(null);

  const applyWorkspaceData = (workspaceData: {
    focus_now: Record<string, unknown> | null;
    needs_action: Record<string, unknown>[];
    planned: Record<string, unknown>[];
    resync: Record<string, unknown>[];
    updates: Record<string, unknown>[];
    opportunities: Record<string, unknown>[];
    snapshot_metrics?: Record<string, unknown>;
  }) => {
    setFocusNow(workspaceData.focus_now ? toWorkspaceItem(workspaceData.focus_now) : null);
    setNeedsAction(workspaceData.needs_action.map(toWorkspaceItem));
    setPlannedItems(workspaceData.planned.map(toWorkspaceItem));
    setResyncItems(workspaceData.resync.map(toWorkspaceItem));
    setUpdates(workspaceData.updates.map(toWorkspaceItem));
    setOpportunities(workspaceData.opportunities.map(toWorkspaceItem));
    setTotalDeadlines(
      workspaceData.needs_action.length +
      workspaceData.planned.length +
      workspaceData.resync.length +
      (workspaceData.focus_now ? 1 : 0)
    );
  };

  const refreshWorkspace = async () => {
    const workspaceData = await profileService.getIntelligenceWorkspace();
    if (!workspaceData.ok) return;
    applyWorkspaceData({
      focus_now: workspaceData.focus_now,
      needs_action: workspaceData.needs_action,
      planned: workspaceData.planned,
      resync: workspaceData.resync,
      updates: workspaceData.updates,
      opportunities: workspaceData.opportunities,
      snapshot_metrics: workspaceData.snapshot_metrics,
    });
  };

  useEffect(() => {
    (async () => {
      try {
        const [deadlinesData, coursesData, workspaceData, intelligenceData] = await Promise.all([
          profileService.getAllDeadlines(),
          profileService.getActiveCourses(),
          profileService.getIntelligenceWorkspace(),
          profileService.getIntelligenceFeed(),
        ]);

        const { total_deadlines, all_deadlines } = deadlinesData;
        setAllDeadlines(all_deadlines || []);

        // `ok` means the workspace API succeeded. Empty buckets are valid (e.g. no work
        // due). Do not treat that as "no workspace" — old logic fell back to the priority
        // feed or /deadlines, which lack suggested_slot_* and broke Commit / Needs action.
        if (workspaceData.ok) {
          applyWorkspaceData({
            focus_now: workspaceData.focus_now,
            needs_action: workspaceData.needs_action,
            planned: workspaceData.planned,
            resync: workspaceData.resync,
            updates: workspaceData.updates,
            opportunities: workspaceData.opportunities,
            snapshot_metrics: workspaceData.snapshot_metrics,
          });
        } else if (intelligenceData.feed && intelligenceData.feed.length > 0) {
          // Workspace request failed: legacy feed has no suggested slots or Commit wiring.
          const fallbackItems = intelligenceData.feed
            .filter((item): item is Record<string, unknown> => !!item && typeof item === "object")
            .slice(0, 5)
            .map(toWorkspaceItem);
          setNeedsAction(fallbackItems);
          setPlannedItems([]);
          setResyncItems([]);
          setFocusNow(null);
          setUpdates([]);
          setOpportunities([]);
          setTotalDeadlines(intelligenceData.feed.length);
        } else {
          setTotalDeadlines(total_deadlines || 0);
          setNeedsAction([]);
          setPlannedItems([]);
          setResyncItems([]);
          setFocusNow(null);
          setUpdates([]);
          setOpportunities([]);
        }

        const mappedCourses = (coursesData || []).map(c => ({
          id: c.id,
          code: c.course_code || 'N/A',
          title: c.title,
          color: c.color || 'bg-slate-500',
          progress: 0,
          alerts: 0,
        }));
        setActiveCoursesData(mappedCourses);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      } finally {
        setIsContentLoading(false);
      }
    })();
  }, []);

  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined);


  const openModal = (modalType: string, date?: string) => {
    setSelectedDate(date);
    setActiveModal(modalType);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const handleScheduleUpdate = () => {
    setScheduleRefreshKey(prev => prev + 1);
  };

  const getStatusIndicator = (status: string) => {
    switch (status) {
      case "pending": return <Clock size={14} className="text-slate-400" />;
      case "in-progress": return <Activity size={14} className="text-slate-900" />;
      case "submitted": return <CheckCircle size={14} className="text-slate-900" />;
      case "missed": return <AlertTriangle size={14} className="text-rose-500" />;
      default: return <AlertTriangle size={14} className="text-slate-300" />;
    }
  };

  const handleResolveBlock = async (
    item: WorkspaceItem,
    resolution: "completed" | "partial" | "skipped"
  ) => {
    if (!item.linked_calendar_event_id) {
      toast.error("No linked planned block found for this item.");
      return;
    }
    try {
      setResolvingEventId(item.linked_calendar_event_id);
      await profileService.resolvePlannedBlock(item.linked_calendar_event_id, resolution);
      await refreshWorkspace();
      setScheduleRefreshKey((prev) => prev + 1);
      toast.success(`Marked as ${resolution}.`);
    } catch (error) {
      console.error("Failed to resolve block:", error);
      toast.error("Failed to save resolution. Please try again.");
    } finally {
      setResolvingEventId(null);
    }
  };

  const handlePlanSuggestedBlock = async (item: WorkspaceItem) => {
    if (!item.suggested_block_start || !item.suggested_block_end) {
      toast.error("No suggested window yet — add a few calendar events so we can find gaps.");
      return;
    }
    try {
      setPlanningAssignmentId(item.id);
      await calendarService.createEvent({
        title: `Focus: ${item.title}`,
        description: `Engine-suggested focus block. ${item.suggested_slot_summary ?? ""}`,
        start_time: item.suggested_block_start,
        end_time: item.suggested_block_end,
        all_day: false,
        event_type: "focus",
        assignment_id: item.id,
        ...(isLikelyUuid(item.course_id) ? { course_id: item.course_id! } : {}),
      });
      toast.success("Focus block added to your calendar.");
      await refreshWorkspace();
      setScheduleRefreshKey((prev) => prev + 1);
    } catch (error) {
      console.error("Plan suggested block failed:", error);
      toast.error("Could not create the block. Try again.");
    } finally {
      setPlanningAssignmentId(null);
    }
  };

  const handleResyncBlock = async (item: WorkspaceItem) => {
    if (!item.linked_calendar_event_id) {
      toast.error("No linked block found to resync.");
      return;
    }
    try {
      setResyncingEventId(item.linked_calendar_event_id);
      const result = await profileService.resyncPlannedBlock(item.linked_calendar_event_id, 60);
      await refreshWorkspace();
      setScheduleRefreshKey((prev) => prev + 1);
      const localStart = new Date(result.new_start_time).toLocaleString();
      toast.success(`Resynced to ${localStart}`);
    } catch (error) {
      console.error("Failed to resync block:", error);
      toast.error("Failed to resync. Please try again.");
    } finally {
      setResyncingEventId(null);
    }
  };

  const actionPool = [
    ...(needsAction || []),
    ...(plannedItems || []),
    ...(resyncItems || []),
    ...(focusNow ? [focusNow] : []),
  ];
  const workspaceTabs: Array<{ id: "needsAction" | "planned" | "resync"; label: string; count: number }> = [
    { id: "needsAction", label: "Needs action", count: needsAction.length },
    { id: "planned", label: "Planned", count: plannedItems.length },
    { id: "resync", label: "Reschedule", count: resyncItems.length },
  ];

  const renderTaskSection = (
    title: string,
    subtitle: string,
    items: WorkspaceItem[],
    Icon: React.ElementType,
    heightClass: string = "",
    tone: "default" | "resync" = "default"
  ) => (
    <div className={`bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col ${heightClass}`}>
      <div className="px-6 py-5 flex justify-between items-center border-b border-slate-50 transition-all shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-[#F9F8F6] flex items-center justify-center text-emerald-600">
            <Icon size={18} strokeWidth={2} />
          </div>
          <div>
            <h3 className="typography-header">{title}</h3>
            <p className="typography-label text-slate-400 mt-0.5">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {title !== "Focus Now" && (
            <span className="typography-label !text-slate-300">
              {items.length} {items.length === 1 ? 'Item' : 'Items'}
            </span>
          )}
        </div>
      </div>

      <div className={`p-5 space-y-4 ${heightClass && heightClass !== "h-auto" ? "overflow-y-auto custom-scrollbar flex-1" : ""} ${title === "Focus Now" ? "bg-emerald-50/20" : ""}`}>
        {items.length > 0 ? (
          items.map((item) => (
            <div
              key={item.id}
              className={`p-5 border rounded-xl transition-all group ${tone === "resync"
                ? "bg-rose-50/40 border-rose-100 hover:border-rose-200"
                : "bg-[#F9F8F6]/50 border-slate-100/50 hover:border-emerald-200/50"
                }`}
            >
              <div className={`${title === "Focus Now" ? "flex flex-col md:flex-row md:items-center justify-between gap-6" : "flex flex-col md:flex-row md:items-center justify-between gap-3"}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    {title === "Focus Now" ? (
                      <div className="px-2 py-0.5 bg-emerald-500/10 text-emerald-600 rounded text-[9px] font-black uppercase tracking-widest border border-emerald-500/20">
                        Live Focus
                      </div>
                    ) : (
                      <div className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${getPriorityColor(item.tier || "low")}`}>
                        {item.tier}
                      </div>
                    )}
                    {item.course_id && !item.course_id.includes("-") && (
                      <span className="typography-label !text-slate-400">{item.course_id}</span>
                    )}
                  </div>

                  <h4 className={`${title === "Focus Now" ? "typography-focus-title" : "typography-item-title"} mb-2`}>{item.title}</h4>

                  {item.deadline_day_message && (
                    <p className={`text-[12px] font-medium leading-relaxed ${title === "Focus Now" ? "text-emerald-700/80" : (tone === "resync" ? "text-rose-600" : "text-amber-600")}`}>
                      {item.deadline_day_message}
                    </p>
                  )}

                  {item.why_surfaced && item.why_surfaced.length > 0 && title !== "Focus Now" && (
                    <p className="text-[11px] text-slate-500 mt-2 font-medium opacity-80">
                      Signal: {item.why_surfaced.join(", ")}
                    </p>
                  )}
                </div>

                {title === "Focus Now" && (
                  <div className="hidden md:flex flex-col items-end gap-3 shrink-0">
                    <div className="py-2.5 px-5 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-600/20">
                      Focus Active
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className={`text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-100 ${title === "Focus Now" ? "py-6" : ""}`}>
            <p className="typography-label !text-slate-300">No Items</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderModal = () => {
    if (!activeModal) return null;
    return (
      <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm flex items-center justify-center z-[100] p-4 animate-in fade-in duration-300">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-[80vh] overflow-hidden flex flex-col border border-slate-200">
          <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-xs font-black tracking-widest text-slate-800 uppercase">
              {activeModal === "assignments" ? "All deadlines" : activeModal === "calendar" ? "Horizon Scan" : activeModal === "add-event" ? "New Event" : "Item Detail"}
            </h3>
            <button onClick={closeModal} className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all">
              <X size={16} />
            </button>
          </div>
          <div className="p-8 overflow-y-auto custom-scrollbar flex-1 bg-white">
            {activeModal === "assignments" && <DeadlinesModal allDeadlines={allDeadlines} getStatusIndicator={getStatusIndicator} />}
            {activeModal === "add-event" && <AddEventModal onClose={closeModal} onSuccess={handleScheduleUpdate} initialDate={selectedDate} />}
            {activeModal === "calendar" && (
              <div className="min-h-[400px]">
                <HorizonTimeline
                  events={actionPool.map(d => ({
                    id: d.id,
                    title: d.title,
                    course: d.course_id || "General",
                    due_date: d.due_date || "No Date",
                    priority: d.tier || "low",
                    score: d.score,
                    daysFromNow: d.due_date ? Math.max(0, Math.min(13, Math.floor((new Date(d.due_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))) : 13
                  }))}
                  onAddEvent={() => console.log('Open Add Event Drawer')}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (isContentLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 md:space-y-12 animate-in fade-in duration-1000">
      <div>
        <SemesterSummary
          total_deadlines={totalDeadlines}
          onOpenDeadlines={() => openModal("assignments")}
        />
      </div>

      {focusNow && (
        <div className="bg-[#F9F8F6]/80 border border-emerald-100/50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 transition-all animate-in slide-in-from-top-4 duration-1000 shadow-sm mb-12">
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-emerald-600 border border-emerald-100 shadow-sm">
              <Target size={24} strokeWidth={2} />
            </div>
            <div>
              <p className="typography-label !text-emerald-700/60 mb-1">Live Focus</p>
              <h4 className="typography-focus-title !text-slate-900 leading-tight">{focusNow.title}</h4>
              {focusNow.deadline_day_message && (
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">{focusNow.deadline_day_message}</p>
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-emerald-600/5 text-emerald-700 border border-emerald-600/10 rounded-xl text-[10px] font-black uppercase tracking-widest">
              Active Session
            </div>
            <button
              onClick={() => handleResolveBlock(focusNow, "completed")}
              disabled={!focusNow.linked_calendar_event_id || resolvingEventId === focusNow.linked_calendar_event_id}
              className="px-3 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest disabled:opacity-50"
            >
              Done
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Main Action Area (Left, 2 columns) */}
        <div className="lg:col-span-2 space-y-12">
          <div className="h-[500px] bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm flex flex-col">
            <div className="px-6 py-5 border-b border-slate-50 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-6">
                {workspaceTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveWorkspaceTab(tab.id)}
                    className={`relative pb-5 -mb-5 transition-all group ${activeWorkspaceTab === tab.id
                      ? "text-slate-900 border-b-2 border-slate-900"
                      : "text-slate-400 hover:text-slate-600"
                      }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`typography-label ${activeWorkspaceTab === tab.id ? "!text-slate-900" : "!text-slate-400"}`}>
                        {tab.label}
                      </span>
                      {tab.count > 0 && (
                        <div className={`
                          min-w-[18px] h-[18px] px-1.5 flex items-center justify-center rounded-full text-[9px] font-black tracking-normal transition-all
                          ${activeWorkspaceTab === tab.id
                            ? "bg-slate-900 text-white"
                            : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                          }
                        `}>
                          {tab.count}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 flex-1 overflow-y-auto custom-scrollbar">
              {activeWorkspaceTab === "needsAction" && (
                <div className="space-y-4">
                  <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-2">
                    Priority tasks without a focus block
                  </p>
                  {needsAction.length > 0 ? (
                    needsAction.map((item) => (
                      <div
                        key={item.id}
                        className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white hover:border-emerald-200/40 hover:shadow-sm transition-all duration-300"
                      >
                        <div className="relative p-5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border ${getPriorityColor(item.tier || "low")}`}>
                                {item.tier}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">
                                {item.course_id && !isLikelyUuid(item.course_id) ? item.course_id : "General"}
                              </span>
                            </div>
                            <h4 className="text-[16px] font-bold text-slate-900 tracking-tight leading-snug group-hover:text-emerald-900 transition-colors">{item.title}</h4>
                            
                            {item.deadline_day_message && (
                              <p className="text-[11px] text-amber-600 font-bold mt-1 uppercase tracking-tight italic">
                                {item.deadline_day_message}
                              </p>
                            )}
                            {item.suggested_slot_summary ? (
                              <p className="text-[11px] text-slate-600 mt-2 flex items-start gap-2 leading-snug">
                                <Clock size={13} className="text-emerald-600 shrink-0 mt-0.5" strokeWidth={2} />
                                <span>
                                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                                    Suggested time ·{" "}
                                  </span>
                                  {item.suggested_slot_summary}
                                </span>
                              </p>
                            ) : (
                              <p className="text-[10px] text-slate-400 mt-2">No free slot suggested yet.</p>
                            )}
                          </div>

                          <div className="flex items-center shrink-0">
                            <button
                              type="button"
                              onClick={() => handlePlanSuggestedBlock(item)}
                              disabled={planningAssignmentId === item.id || !item.suggested_block_start}
                              className="h-9 px-4 bg-slate-900 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all active:scale-[0.98] disabled:opacity-20 flex items-center gap-2"
                            >
                              {planningAssignmentId === item.id ? (
                                <Loader2 size={12} className="animate-spin" />
                              ) : (
                                <CalendarRange size={12} />
                              )}
                              <span>Commit</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-100">
                      <p className="text-[10px] font-bold uppercase text-slate-300 tracking-wider">No items needing action</p>
                    </div>
                  )}
                </div>
              )}

              {activeWorkspaceTab === "planned" && (
                <div className="space-y-4">
                  <div className="flex flex-col gap-1 mb-3">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">
                      Scheduled focus blocks
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium max-w-xl leading-relaxed">
                      These assignments already have time on your calendar — stay the course or adjust from the weekly schedule.
                    </p>
                  </div>
                  {plannedItems.length > 0 ? (
                    plannedItems.map((item) => (
                      <div
                        key={item.id}
                        className="group p-5 md:p-6 rounded-2xl border border-slate-100 bg-white hover:border-emerald-200/50 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="min-w-0">
                            <h4 className="typography-item-title mb-2 text-slate-900 group-hover:text-emerald-900 transition-colors">
                              {item.title}
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              <Clock size={12} className="text-emerald-500" />
                              {item.planned_window_summary ? (
                                <span className="text-slate-600 normal-case font-semibold tracking-normal text-[12px]">
                                  {item.planned_window_summary}
                                </span>
                              ) : (
                                <span>Upcoming block</span>
                              )}
                            </div>
                          </div>
                          <div className={`px-3 py-1.5 rounded-lg border text-[9px] font-black uppercase tracking-wider shrink-0 ${getPriorityColor(item.tier || "low")}`}>
                            {item.tier || "low"}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-100">
                      <p className="text-[10px] font-bold uppercase text-slate-300 tracking-wider">No planned items</p>
                    </div>
                  )}
                </div>
              )}

              {activeWorkspaceTab === "resync" && (
                <div className="space-y-4">
                  <div className="flex flex-col gap-1 mb-3">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest">
                      Recovery lane
                    </p>
                    <p className="text-[10px] text-slate-400 font-medium max-w-xl leading-relaxed">
                      Missed or partial blocks stay here. We propose a fresh slot around your real calendar — reschedule in one tap or close the loop with a quick resolution.
                    </p>
                  </div>
                  {resyncItems.length > 0 ? (
                    resyncItems.map((item) => (
                      <div
                        key={item.id}
                        className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white hover:border-rose-200/60 hover:shadow-sm transition-all duration-300"
                      >
                        <div className="absolute top-0 left-0 w-1 h-full bg-rose-400/20" />
                        <div className="p-4 sm:p-5">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1.5 opacity-60">
                                <Activity size={12} className="text-rose-500" />
                                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-rose-500">Recovery Required</span>
                              </div>
                              <h4 className="text-[15px] font-bold text-slate-900 tracking-tight leading-tight">{item.title}</h4>
                            </div>
                            
                            <div className="flex flex-wrap items-center gap-2">
                              {item.suggested_slot_summary && (
                                <div className="mr-4 flex flex-col items-end leading-none">
                                  <span className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1">Optimized Gap</span>
                                  <span className="text-[10px] font-bold text-slate-600">{item.suggested_slot_summary}</span>
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => handleResyncBlock(item)}
                                disabled={!item.linked_calendar_event_id || resyncingEventId === item.linked_calendar_event_id || resolvingEventId === item.linked_calendar_event_id}
                                className="h-9 px-4 bg-slate-900 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-emerald-600 transition-all disabled:opacity-20 flex items-center gap-2 shadow-sm"
                              >
                                {resyncingEventId === item.linked_calendar_event_id ? (
                                  <Loader2 size={12} className="animate-spin" />
                                ) : (
                                  <Clock size={12} />
                                )}
                                <span>Place Slot</span>
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <p className="text-[10px] font-medium italic text-slate-400">
                              Caught up manually? Close the loop:
                            </p>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleResolveBlock(item, "completed")}
                                disabled={!item.linked_calendar_event_id || resolvingEventId === item.linked_calendar_event_id || resyncingEventId === item.linked_calendar_event_id}
                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-all disabled:opacity-20"
                                title="Mark Complete"
                              >
                                <CheckCircle size={16} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleResolveBlock(item, "partial")}
                                disabled={!item.linked_calendar_event_id || resolvingEventId === item.linked_calendar_event_id || resyncingEventId === item.linked_calendar_event_id}
                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-md transition-all disabled:opacity-20"
                                title="Partial / Busy"
                              >
                                <Activity size={16} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleResolveBlock(item, "skipped")}
                                disabled={!item.linked_calendar_event_id || resolvingEventId === item.linked_calendar_event_id || resyncingEventId === item.linked_calendar_event_id}
                                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-all disabled:opacity-20"
                                title="Skip / Abandon"
                              >
                                <X size={16} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-10 bg-slate-50/50 rounded-xl border border-dashed border-slate-100">
                      <p className="text-[10px] font-bold uppercase text-slate-300 tracking-wider">No items needing resync</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <DeadlineStrip 
            deadlines={allDeadlines.map((d: any) => ({
              id: d.id,
              title: d.title,
              course: d.course || d.course_code || "General",
              due_date: d.due_date,
              priority: d.priority || "low",
              type: d.type,
              status: d.status
            }))} 
            onOpenDeadlines={() => openModal("assignments")} 
            heightClass="h-[370px]"
          />

          <WeeklySchedule
            openModal={openModal}
            refreshKey={scheduleRefreshKey}
            heightClass="h-[630px]"
          />
        </div>

        <aside className="space-y-12">
          <ActiveCourses activeCourses={activeCoursesData} heightClass="h-[500px]" />
          {renderTaskSection("Updates", "Recent Activity", updates, Bell, "h-[500px]")}
          {renderTaskSection("Campus Events", "Clubs & Community", opportunities, Users, "h-[500px]")}
        </aside>

      </div>

      {renderModal()}
    </div>
  );
};

export default Dashboard;
