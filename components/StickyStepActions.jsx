import Link from "next/link";

export default function StickyStepActions({
  backHref,
  backLabel = "Back",
  nextLabel = "Next Step",
  nextType = "button",
  nextDisabled = false,
  nextLoading = false,
  onNext,
  form,
  summary,
  helperText,
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          {summary ? (
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
              {summary}
            </p>
          ) : null}
          {helperText ? (
            <p className="mt-1 text-sm text-stone-500">{helperText}</p>
          ) : null}
        </div>

        <div className="flex w-full gap-3 sm:w-auto">
          {backHref ? (
            <Link
              href={backHref}
              className="flex-1 rounded-2xl border border-stone-200 bg-white px-5 py-3 text-center text-sm font-semibold text-stone-700 transition hover:border-stone-300 hover:text-stone-900 sm:flex-none sm:min-w-[140px]"
            >
              {backLabel}
            </Link>
          ) : null}

          <button
            type={nextType}
            form={form}
            onClick={onNext}
            disabled={nextDisabled || nextLoading}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_-22px_rgba(4,120,87,0.75)] transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-emerald-400 sm:min-w-[220px] sm:flex-none"
          >
            {nextLoading ? (
              <span className="h-4 w-4 rounded-full border-2 border-white/80 border-t-transparent animate-spin" />
            ) : null}
            <span>{nextLoading ? "Processing..." : nextLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}