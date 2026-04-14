import React from "react";

const shimmerPulse = "animate-pulse bg-slate-200/60";

const SemesterSummaryShimmer: React.FC = () => (
  <div className="bg-[#F9F8F6] rounded-2xl px-6 py-5">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-200 animate-pulse" />
          <div className={`h-3 w-24 rounded-full ${shimmerPulse}`} />
        </div>
        <div className={`h-8 w-48 rounded-md ${shimmerPulse}`} />
        <div className={`h-4 w-32 rounded-md ${shimmerPulse}`} />
      </div>

      <div className="flex items-center gap-8">
        <div>
          <div className={`h-3 w-10 rounded-full mb-2 ${shimmerPulse}`} />
          <div className="flex items-baseline gap-1">
            <div className={`h-8 w-6 rounded-md ${shimmerPulse}`} />
            <div className={`h-4 w-10 rounded-md ${shimmerPulse}`} />
          </div>
        </div>
        <div className="w-px h-8 bg-slate-200/60" />
        <div>
          <div className={`h-3 w-10 rounded-full mb-2 ${shimmerPulse}`} />
          <div className="flex items-baseline gap-1">
            <div className={`h-8 w-6 rounded-md ${shimmerPulse}`} />
            <div className={`h-4 w-10 rounded-md ${shimmerPulse}`} />
          </div>
        </div>
      </div>
    </div>

    {/* Progress bar shimmer */}
    <div className="mt-5">
      <div className="flex justify-between mb-2">
        <div className={`h-3 w-16 rounded-full ${shimmerPulse}`} />
        <div className={`h-3 w-12 rounded-full ${shimmerPulse}`} />
        <div className={`h-3 w-12 rounded-full ${shimmerPulse}`} />
      </div>
      <div className="w-full h-1 bg-slate-200/50 rounded-full overflow-hidden">
        <div className={`h-full w-1/3 bg-slate-200 animate-pulse`} />
      </div>
    </div>
  </div>
);

export default SemesterSummaryShimmer;
