interface TrackingStepperProps {
  /** Zero-based index of the current active step. */
  currentStep: number;
}

const steps = ["Order Placed", "Shipped", "In Transit", "Delivered"] as const;

export default function TrackingStepper({ currentStep }: TrackingStepperProps) {
  const totalSteps = steps.length - 1;
  const normalizedStep = Math.max(0, Math.min(totalSteps, currentStep));

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-[#D3DCE3] bg-white p-4">
      <div className="relative flex min-w-[360px] items-center justify-between gap-2 sm:min-w-0">
        <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#D8E6F4]" />
        <div
          className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#FFB85C] transition-all"
          style={{ width: `${(normalizedStep / totalSteps) * 100}%` }}
        />

        {steps.map((step, index) => {
          const isCompleted = index < normalizedStep;
          const isCurrent = index === normalizedStep;
          const isUpcoming = index > normalizedStep;

          return (
            <div key={step} className="relative flex flex-1 flex-col items-center text-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold ${
                  isCompleted
                    ? "border-[#3C87E9] bg-[#3C87E9] text-white"
                    : isCurrent
                      ? "border-[#FFB85C] bg-[#FFF4E5] text-[#C97B00]"
                      : "border-[#D3DCE3] bg-white text-[#536680]"
                }`}
              >
                {isCompleted ? "✓" : index + 1}
              </div>
              <div className="mt-2 flex flex-col items-center">
                <span
                  className={`text-xs font-medium ${
                    isCompleted || isCurrent ? "text-[#161A21]" : "text-[#536680]"
                  }`}
                >
                  {step}
                </span>
                {isUpcoming ? <span className="mt-1 text-[10px] text-[#697586]">Upcoming</span> : null}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
