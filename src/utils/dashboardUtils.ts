// dashboardUtils.ts

export const courseColorClass = (course: string | undefined | null) => {
  const colors = [
    "bg-rose-500",    // red
    "bg-indigo-500",  // blue (indigo)
    "bg-emerald-500", // green
    "bg-amber-500",   // yellow
    "bg-violet-500",  // purple
    "bg-sky-500",     // sky
  ];
  if (!course || typeof course !== "string" || course.length === 0) {
    return colors[0];
  }
  let hash = 0;
  for (let i = 0; i < course.length; i++) hash += course.charCodeAt(i);
  return colors[hash % colors.length];
};

export const getPriorityColor = (priority: string) => {
  switch (priority?.toLowerCase()) {
    case "high":
    case "critical":
      return "bg-rose-50 text-rose-600 border-rose-100";
    case "medium":
      return "bg-amber-50 text-amber-600 border-amber-100";
    case "low":
      return "bg-emerald-50 text-emerald-600 border-emerald-100";
    default:
      return "bg-slate-50 text-slate-500 border-slate-100";
  }
};

export const formatTimeLeft = (seconds: number): string => {
  if (seconds <= 0) return "Just now";
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (days > 0) return `${days}d${days > 1 ? "" : ""}`;
  if (hours > 0) return `${hours}h${hours > 1 ? "" : ""}`;
  if (minutes > 0) return `${minutes}m${minutes > 1 ? "" : ""}`;
  return "now";
};
