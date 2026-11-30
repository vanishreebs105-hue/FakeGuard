import { useEffect, useState } from "react";
import { History, ArrowRight, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import { fetchHistory } from "../lib/api";
import { cn } from "../lib/cn";

interface Item {
  id: number;
  created_at: string;
  prediction: number;
  label: string;
  confidence: number;
  fake_probability: number;
  input_summary: string;
}

const COLLAPSED_COUNT = 4;

export function RecentAnalyses() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchHistory(20);
        if (!cancelled) setItems(data.items ?? []);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleItems = expanded ? items : items.slice(0, COLLAPSED_COUNT);
  const hasMore = items.length > COLLAPSED_COUNT;

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-bg-muted/50">
        <div className="flex items-center gap-2.5">
          <History size={15} className="text-coral" />
          <span className="text-[13px] font-bold text-text-primary uppercase tracking-wider">
            Recent Analyses
          </span>
        </div>
        <Link
          to="/history"
          className="text-2xs font-semibold text-accent hover:text-coral flex items-center gap-1 transition-colors"
        >
          View all
          <ArrowRight size={11} />
        </Link>
      </div>

      {/* List */}
      <div className="p-2">
        {loading && (
          <div className="p-6 text-center">
            <Loader2 size={14} className="text-text-muted animate-spin mx-auto" />
          </div>
        )}

        {!loading && (error || items.length === 0) && (
          <div className="p-6 text-center">
            <div className="text-[13px] text-text-muted">
              No previous analyses
            </div>
            <div className="text-2xs text-text-faint mt-1">
              Your completed analyses will appear here.
            </div>
          </div>
        )}

        {!loading &&
          items.length > 0 &&
          visibleItems.map((it) => {
            const isFake = it.prediction === 1;
            return (
              <div
                key={it.id}
                className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-bg-muted/60 transition-colors"
              >
                <div
                  className={cn(
                    "w-1.5 h-1.5 rounded-full shrink-0",
                    isFake ? "bg-suspicious" : "bg-genuine"
                  )}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-mono text-text-primary truncate">
                    {it.input_summary || `Analysis #${it.id}`}
                  </div>
                  <div className="text-2xs text-text-muted">
                    {new Date(it.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div
                    className={cn(
                      "text-[11px] font-medium",
                      isFake ? "text-suspicious-text" : "text-genuine-text"
                    )}
                  >
                    {isFake ? "Potentially Fake" : "Genuine"}
                  </div>
                  <div className="text-2xs text-text-muted font-mono">
                    {(it.confidence * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Expand / collapse toggle */}
      {hasMore && !loading && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="w-full px-5 py-3 border-t border-border flex items-center justify-center gap-2 text-[12px] font-semibold text-accent hover:bg-bg-muted/60 transition-colors"
        >
          {expanded ? (
            <>
              <ChevronUp size={14} />
              Show fewer
            </>
          ) : (
            <>
              <ChevronDown size={14} />
              Show all {items.length} analyses
            </>
          )}
        </button>
      )}
    </div>
  );
}