import React from "react";
import { ChevronUp } from "lucide-react";

interface LoadMoreButtonProps {
  onClick: () => void;
  isLoading?: boolean;
}

const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({
  onClick,
  isLoading = false,
}) => {
  return (
    <div className="flex justify-center mb-4 mt-2">
      <button
        onClick={onClick}
        disabled={isLoading}
        className="group relative flex items-center gap-2 bg-[#F9F8F6]/80 text-slate-500 border border-slate-200/60 px-4 py-1.5 md:px-5 md:py-2 rounded-full shadow-sm hover:shadow hover:bg-white hover:text-emerald-700 hover:border-emerald-200 transition-all duration-300 disabled:opacity-70 text-xs md:text-sm font-semibold tracking-wider uppercase"
      >
        {isLoading ? (
          <div className="flex items-center gap-1 md:gap-2">
            <div className="w-3 h-3 md:w-3.5 md:h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            <span>LOADING...</span>
          </div>
        ) : (
          <>
            <ChevronUp size={14} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            <span>Load earlier</span>
          </>
        )}
      </button>
    </div>
  );
};

export default LoadMoreButton;
