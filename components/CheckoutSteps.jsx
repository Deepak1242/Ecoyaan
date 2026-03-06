const steps = ["Cart", "Shipping", "Payment"];

export default function CheckoutSteps({ current }) {
  return (
    <div className="mb-8 rounded-[24px] border border-white/70 bg-white/80 px-4 py-4 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.35)] backdrop-blur">
      <div className="flex items-center justify-between gap-2 sm:gap-4">
      {steps.map((step, i) => {
        const index = i + 1;
        const isCompleted = index < current;
        const isActive = index === current;

        return (
          <div key={step} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition
                  ${isCompleted ? "bg-emerald-700 text-white" : ""}
                  ${isActive ? "bg-emerald-700 text-white ring-4 ring-emerald-100" : ""}
                  ${!isCompleted && !isActive ? "bg-stone-200 text-stone-500" : ""}
                `}
              >
                {isCompleted ? "✓" : index}
              </div>
              <span
                className={`mt-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                  isActive ? "text-emerald-700" : "text-stone-400"
                }`}
              >
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mb-6 h-px flex-1 mx-2 ${
                  isCompleted ? "bg-emerald-700" : "bg-stone-200"
                }`}
              />
            )}
          </div>
        );
      })}
      </div>
    </div>
  );
}
