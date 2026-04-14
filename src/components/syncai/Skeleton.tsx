import React from 'react';

export const Skeleton = ({ className }: { className?: string }) => {
  return (
    <div className={`animate-pulse bg-slate-200/60 rounded-xl ${className}`} />
  );
};

export const DashboardSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-12">
      {/* Summary Skeleton */}
      <div className="h-32 w-full bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Main Action Area Skeleton */}
          <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden h-[500px] flex flex-col">
            <div className="px-6 py-5 border-b border-slate-50 flex gap-6">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-24" />
            </div>
            <div className="p-6 space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-5 bg-slate-50/50 border border-slate-100/50 rounded-xl flex justify-between items-center">
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-5 w-1/2" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-10 w-32" />
                </div>
              ))}
            </div>
          </div>

          {/* Deadline Strip Skeleton */}
          <div className="h-[370px] w-full bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />

          {/* Schedule Skeleton */}
          <div className="h-[630px] w-full bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />
        </div>

        <aside className="space-y-12">
          {/* Sidebar Skeletons */}
          <div className="h-[500px] w-full bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />
          <div className="h-[500px] w-full bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />
          <div className="h-[500px] w-full bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />
        </aside>
      </div>
    </div>
  );
};
