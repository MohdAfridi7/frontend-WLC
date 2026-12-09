import React from "react";
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from "lucide-react";

const btn =
  "rounded-md bg-white p-1.5 text-slate-600 shadow hover:bg-slate-50 hover:text-indigo-600 disabled:opacity-40 disabled:hover:text-slate-600";

// Renders 4 small buttons: move to first / back / forward / last
export default function ReorderButtons({ onMove, isFirst, isLast }) {
  return (
    <>
      <button type="button" title="Move to first" disabled={isFirst} onClick={() => onMove("first")} className={btn}>
        <ChevronsLeft className="h-4 w-4" />
      </button>
      <button type="button" title="Move back" disabled={isFirst} onClick={() => onMove("up")} className={btn}>
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button type="button" title="Move forward" disabled={isLast} onClick={() => onMove("down")} className={btn}>
        <ChevronRight className="h-4 w-4" />
      </button>
      <button type="button" title="Move to last" disabled={isLast} onClick={() => onMove("last")} className={btn}>
        <ChevronsRight className="h-4 w-4" />
      </button>
    </>
  );
}
