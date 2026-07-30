import PawIcon from "./PawIcon";

const STAGES = [
  { key: "pending", label: "Requested" },
  { key: "confirmed", label: "Confirmed" },
  { key: "in-progress", label: "Grooming" },
  { key: "completed", label: "Freshened up" },
];

const rank = { pending: 0, confirmed: 1, "in-progress": 2, completed: 3, cancelled: -1 };

const PawStepper = ({ status }) => {
  if (status === "cancelled") {
    return (
      <div className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 inline-block">
        Cancelled
      </div>
    );
  }

  const current = rank[status] ?? 0;

  return (
    <div className="flex items-center">
      {STAGES.map((stage, i) => {
        const reached = i <= current;
        return (
          <div key={stage.key} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  reached ? "bg-forest text-cream" : "bg-forest/10 text-forest/30"
                }`}
              >
                <PawIcon className="h-4 w-4" />
              </div>
              <span className={`text-[11px] font-medium ${reached ? "text-forest" : "text-forest/30"}`}>
                {stage.label}
              </span>
            </div>
            {i < STAGES.length - 1 && (
              <div className={`mx-1 mb-4 h-0.5 w-6 sm:w-10 ${i < current ? "bg-forest" : "bg-forest/10"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default PawStepper;
