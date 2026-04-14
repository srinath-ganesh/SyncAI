import React, { useEffect, useState } from "react";
import { profileService } from "@/service";
import SemesterSummaryShimmer from "./SemesterSummaryShimmer";

const estimateSemesterDates = (currentDate = new Date()) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  let semester = "";
  let startDate, endDate;

  if (month >= 0 && month < 5) {
    semester = `Spring ${year}`;
    startDate = new Date(year, 0, 15);
    endDate = new Date(year, 4, 15);
  } else if (month >= 5 && month < 8) {
    semester = `Summer ${year}`;
    startDate = new Date(year, 5, 1);
    endDate = new Date(year, 7, 15);
  } else {
    semester = `Fall ${year}`;
    startDate = new Date(year, 7, 25);
    endDate = new Date(year, 11, 15);
  }

  const totalWeeks = 16;
  const daysElapsed =
    (currentDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
  let currentWeek = Math.floor(daysElapsed / 7);
  currentWeek = Math.max(1, Math.min(currentWeek, totalWeeks));

  return {
    semester,
    startDate: startDate.toISOString(),
    endDate: endDate.toISOString(),
    currentWeek: Math.max(1, Math.min(currentWeek, totalWeeks)),
    totalWeeks,
  };
};

const SemesterSummary = ({
  total_deadlines,
  onOpenDeadlines,
}: {
  total_deadlines: number;
  onOpenDeadlines?: () => void;
}) => {
  const [semesterInfo, setSemesterInfo] = useState({
    semester: "",
    currentWeek: 0,
    totalWeeks: 16,
    startDate: "",
    endDate: "",
  });
  const [userName, setUserName] = useState<string>("Student");
  const [activeCoursesState, setActiveCoursesState] = useState<any[]>([]);
  const [alertsCount, setAlertsCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadAllData = async () => {
      setLoading(true);
      try {
        const profile = await profileService.getCurrentUserProfile();

        if (profile?.name) {
          setUserName(profile.name.split(" ")[0]);
        }

        if (profile?.semester_start_date && profile?.semester_end_date) {
          const startDate = new Date(profile.semester_start_date);
          const endDate = new Date(profile.semester_end_date);
          const currentDate = new Date();
          const totalDays =
            (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
          const daysElapsed =
            (currentDate.getTime() - startDate.getTime()) /
            (1000 * 60 * 60 * 24);
          const totalWeeks = Math.ceil(totalDays / 7);
          const currentWeek = Math.ceil(daysElapsed / 7);
          setSemesterInfo({
            semester: profile.current_semester || "Current Semester",
            startDate: profile.semester_start_date,
            endDate: profile.semester_end_date,
            currentWeek: Math.max(1, Math.min(currentWeek, totalWeeks)),
            totalWeeks,
          });
        } else {
          setSemesterInfo(estimateSemesterDates());
        }

        const courses = await profileService.getActiveCourses?.();
        setActiveCoursesState(Array.isArray(courses) ? courses : []);

        const alerts = await profileService.getAlertsCount?.();
        setAlertsCount(typeof alerts === "number" ? alerts : 0);
      } catch (error) {
        console.error("Error loading dashboard data:", error);
        setSemesterInfo(estimateSemesterDates());
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, []);

  const progress = (() => {
    if (semesterInfo.startDate && semesterInfo.endDate) {
      const start = new Date(semesterInfo.startDate);
      const end = new Date(semesterInfo.endDate);
      const today = new Date();
      if (today < start) return 0;
      if (today > end) return 100;
      const totalDays =
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
      const daysElapsed =
        (today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
      return Math.round((daysElapsed / totalDays) * 100);
    }
    return (
      Math.round((semesterInfo.currentWeek / semesterInfo.totalWeeks) * 100) ||
      0
    );
  })();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  if (loading) return <SemesterSummaryShimmer />;

  return (
    <div className="bg-[#F9F8F6] rounded-2xl px-6 py-5">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Systems Synced
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {getGreeting()}, {userName}
          </h2>
          <p className="text-slate-400 text-[12px] font-medium mt-1">
            {semesterInfo.semester} · {progress}% complete
          </p>
        </div>

        <div className="flex items-center gap-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
              Week
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-900 leading-none">
                {semesterInfo.currentWeek}
              </span>
              <span className="text-xs text-slate-300 font-medium">
                / {semesterInfo.totalWeeks}
              </span>
            </div>
          </div>
          <div className="w-px h-8 bg-slate-200/60" />
          <button 
            onClick={onOpenDeadlines}
            className="text-left hover:opacity-70 transition-opacity"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
              Tasks
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-900 leading-none">
                {total_deadlines}
              </span>
              <span className="text-xs text-slate-300 font-medium">open</span>
            </div>
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-5">
        <div className="flex justify-between text-[9px] font-medium uppercase tracking-wider text-slate-300 mb-2">
          <span>Semester start</span>
          <span className="text-emerald-600 font-semibold">
            Week {semesterInfo.currentWeek}
          </span>
          <span>Finals</span>
        </div>
        <div className="w-full h-1 bg-slate-200/50 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default SemesterSummary;
