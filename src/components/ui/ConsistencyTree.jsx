
function ConsistencyTree({
  verifiedRuns = 0,
  compact = false,
}) {
  const stages = [
    {
      number: 1,
      name: "Seed",
      icon: "🌱",
      description: "Your journey begins.",
    },
    {
      number: 2,
      name: "Sprout",
      icon: "🌿",
      description: "Consistency starts taking root.",
    },
    {
      number: 3,
      name: "Young Tree",
      icon: "🌱",
      description: "Your effort is becoming visible.",
    },
    {
      number: 4,
      name: "Growing",
      icon: "🌳",
      description: "Your consistency is getting stronger.",
    },
    {
      number: 5,
      name: "Flourishing",
      icon: "🌳",
      description: "Your consistency is taking shape.",
    },
  ];

  const getRank = (runs) => {
    if (runs >= 30) return "Stubborn";
    if (runs >= 20) return "Tracker";
    if (runs >= 10) return "Runner";
    return "Chaser";
  };

  const currentRank = getRank(verifiedRuns);
  const isPermanent = verifiedRuns >= 30;

  const journeyRuns = isPermanent
    ? 10
    : verifiedRuns % 10;

  const getStage = (runs) => {
    if (runs >= 8) return 5;
    if (runs >= 6) return 4;
    if (runs >= 4) return 3;
    if (runs >= 2) return 2;
    return 1;
  };

  const currentStage = isPermanent
    ? 5
    : getStage(journeyRuns);

  const currentTree = stages[currentStage - 1];

  const journeyProgress = isPermanent
    ? 100
    : (journeyRuns / 10) * 100;

  const hasCompletedJourney =
    verifiedRuns === 10 ||
    verifiedRuns === 20 ||
    verifiedRuns === 30;

  const completedRank =
    verifiedRuns === 10
      ? "Chaser"
      : verifiedRuns === 20
        ? "Runner"
        : verifiedRuns === 30
          ? "Tracker"
          : null;

  const newRank =
    verifiedRuns === 10
      ? "Runner"
      : verifiedRuns === 20
        ? "Tracker"
        : verifiedRuns >= 30
          ? "Stubborn"
          : currentRank;

  const treeBackground =
    "bg-gradient-to-b from-emerald-50 via-white to-emerald-50 dark:from-[#10271E] dark:via-[#0B2118] dark:to-[#10271E]";

  const cardBackground =
    "border-gray-100 bg-white dark:border-[#254536] dark:bg-[#10271E]";

  const headingColor =
    "text-gray-900 dark:text-[#F1F5F9]";

  const descriptionColor =
    "text-gray-600 dark:text-[#A7B8AE]";

  return (
    <div className="w-full">
      {/* Compact Community Tree */}
      {compact && (
        <div
          className={`flex flex-col items-center justify-center rounded-3xl p-6 text-center shadow-sm dark:shadow-[0_10px_28px_rgba(0,0,0,0.3)] ${treeBackground}`}
        >
          <div className="text-7xl transition-transform duration-500 hover:scale-110">
            {isPermanent ? "🌳" : currentTree.icon}
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#4ADE80]">
            {isPermanent
              ? "Permanent Tree"
              : `${currentRank} Journey`}
          </p>

          <h3 className={`mt-1 text-2xl font-bold ${headingColor}`}>
            {isPermanent
              ? "Permanently Flourished"
              : currentTree.name}
          </h3>

          <p className={`mt-2 max-w-xs text-sm leading-relaxed ${descriptionColor}`}>
            {isPermanent
              ? "Your consistency has become part of the FasFas forest."
              : currentTree.description}
          </p>
        </div>
      )}

      {/* Full Personal Tree */}
      {!compact && (
        <>
          {/* Rank-Up Celebration */}
          {hasCompletedJourney && !isPermanent && (
            <div className="mb-8 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-8 text-center shadow-sm dark:border-[#315442] dark:from-[#163B2B] dark:via-[#10271E] dark:to-[#163B2B] dark:shadow-[0_10px_28px_rgba(0,0,0,0.3)]">
              <div className="text-6xl">🎉</div>

              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#4ADE80]">
                Congratulations!
              </p>

              <h3 className={`mt-2 text-3xl font-extrabold ${headingColor}`}>
                You completed your {completedRank} journey!
              </h3>

              <p className={`mx-auto mt-4 max-w-xl leading-relaxed ${descriptionColor}`}>
                Your consistency helped your tree flourish.
                You've earned the next FasFas rank and your next
                journey is ready to begin.
              </p>

              <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-emerald-600 px-6 py-3 text-lg font-bold text-white shadow-md">
                🏅 {newRank}
              </div>

              <p className="mt-5 font-medium text-emerald-700 dark:text-[#86EFAC]">
                🌱 Your new journey starts here.
              </p>
            </div>
          )}

          {/* Permanent Stubborn Tree */}
          {isPermanent && (
            <div className="mb-8 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-8 text-center shadow-sm dark:border-[#315442] dark:from-[#163B2B] dark:via-[#10271E] dark:to-[#163B2B] dark:shadow-[0_10px_28px_rgba(0,0,0,0.3)]">
              <div className="text-7xl">🌳</div>

              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#4ADE80]">
                Stubborn
              </p>

              <h3 className={`mt-2 text-3xl font-extrabold ${headingColor}`}>
                Your Tree Has Permanently Flourished
              </h3>

              <p className={`mx-auto mt-4 max-w-xl leading-relaxed ${descriptionColor}`}>
                You've reached Stubborn — the final FasFas rank.
                Your consistency has become part of the FasFas forest.
              </p>

              <div className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-emerald-600 px-6 py-3 text-lg font-bold text-white shadow-md">
                🔥 Stubborn
              </div>

              <p className="mt-5 font-medium text-emerald-700 dark:text-[#86EFAC]">
                🌳 Your tree will remain permanently flourished.
              </p>
            </div>
          )}

          {/* Tree Display */}
          <div className={`flex min-h-[280px] flex-col items-center justify-center rounded-3xl p-8 shadow-sm dark:shadow-[0_10px_28px_rgba(0,0,0,0.3)] ${treeBackground}`}>
            <div className="text-8xl transition-transform duration-500 hover:scale-110">
              {isPermanent ? "🌳" : currentTree.icon}
            </div>

            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#4ADE80]">
              {isPermanent
                ? "Permanent Tree"
                : `${currentRank} Journey`}
            </p>

            <h3 className={`mt-2 text-3xl font-bold ${headingColor}`}>
              {isPermanent
                ? "Permanently Flourished"
                : currentTree.name}
            </h3>

            <p className={`mt-2 text-center ${descriptionColor}`}>
              {isPermanent
                ? "Your consistency has become part of the FasFas forest."
                : currentTree.description}
            </p>
          </div>

          {/* Growth Journey */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-[#4ADE80]">
                  {isPermanent
                    ? "Consistency Complete"
                    : "Growth Journey"}
                </p>

                <h3 className={`mt-1 text-xl font-bold ${headingColor}`}>
                  {isPermanent
                    ? "Your tree has flourished."
                    : "Watch your tree grow"}
                </h3>
              </div>

              <span className="text-sm font-semibold text-gray-500 dark:text-[#A7B8AE]">
                {isPermanent
                  ? "30+ runs"
                  : `${journeyRuns} / 10 runs`}
              </span>
            </div>

            {/* Progress */}
            <div className="mb-6 h-2 overflow-hidden rounded-full bg-emerald-100 dark:bg-[#163B2B]">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all duration-500 dark:bg-[#2DBA4E]"
                style={{ width: `${journeyProgress}%` }}
              />
            </div>

            {/* Stage Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {stages.map((stage) => {
                const isCurrent = stage.number === currentStage;
                const isCompleted = stage.number < currentStage;

                return (
                  <div
                    key={stage.number}
                    className={`rounded-2xl border p-4 text-center shadow-sm transition-all duration-300 dark:shadow-[0_6px_18px_rgba(0,0,0,0.25)] ${
                      isCurrent
                        ? "border-emerald-300 bg-emerald-50 shadow-md dark:border-[#2DBA4E] dark:bg-[#163B2B] dark:shadow-[0_8px_22px_rgba(45,186,78,0.12)]"
                        : isCompleted
                          ? "border-emerald-100 bg-white dark:border-[#315442] dark:bg-[#10271E]"
                          : "border-gray-100 bg-gray-50 dark:border-[#254536] dark:bg-[#0B2118]"
                    }`}
                  >
                    <div
                      className={`text-3xl ${
                        !isCurrent && !isCompleted
                          ? "grayscale opacity-50"
                          : ""
                      }`}
                    >
                      {stage.icon}
                    </div>

                    <p
                      className={`mt-2 text-sm font-semibold ${
                        isCurrent
                          ? "text-emerald-700 dark:text-[#86EFAC]"
                          : "text-gray-600 dark:text-[#A7B8AE]"
                      }`}
                    >
                      {stage.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-400 dark:text-[#82988A]">
                      Stage {stage.number}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default ConsistencyTree;
