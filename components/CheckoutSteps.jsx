const steps = ["Cart", "Shipping", "Payment"];

export default function CheckoutSteps({ current }) {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, i) => {
        const index = i + 1;
        const isCompleted = index < current;
        const isActive = index === current;

        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                  ${isCompleted ? "bg-green-700 text-white" : ""}
                  ${isActive ? "bg-green-700 text-white ring-4 ring-green-100" : ""}
                  ${!isCompleted && !isActive ? "bg-gray-200 text-gray-500" : ""}
                `}
              >
                {isCompleted ? "✓" : index}
              </div>
              <span
                className={`text-xs mt-1 font-medium ${
                  isActive ? "text-green-700" : "text-gray-400"
                }`}
              >
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`h-px w-16 mx-2 mb-4 ${
                  isCompleted ? "bg-green-700" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
