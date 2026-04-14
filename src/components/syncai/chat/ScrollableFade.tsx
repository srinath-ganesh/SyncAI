import React from "react";

/**
 * A wrapper that shows a fade at the bottom if content is scrollable.
 */
const ScrollableFade: React.FC<{
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxHeight?: string | number;
}> = ({ children, className = "", style = {}, maxHeight = "24rem" }) => {
  const [isOverflowing, setIsOverflowing] = React.useState(false);
  const contentRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (contentRef.current) {
      setIsOverflowing(
        contentRef.current.scrollHeight > contentRef.current.clientHeight
      );
    }
  }, [children]);

  return (
    <div className={`relative ${className}`} style={{ maxHeight, ...style }}>
      <div
        ref={contentRef}
        className="overflow-auto pr-1"
        tabIndex={0}
        style={{ maxHeight }}
      >
        {children}
      </div>
      {isOverflowing && (
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-full h-8"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 80%, rgba(255,255,255,1) 100%)",
          }}
        ></div>
      )}
    </div>
  );
};

export default ScrollableFade;
