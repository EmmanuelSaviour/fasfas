
import SectionTitle from "../ui/SectionTitle";
import ConsistencyTree from "../ui/ConsistencyTree";
import { useEffect, useState } from "react";
import API_URL from "../../config/api";

function CommunityForest() {
  const [users, setUsers] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    const fetchCommunity = async () => {
      try {
        const response = await fetch(`${API_URL}/api/community`);
        const data = await response.json();

        if (response.ok && data.success) {
          setUsers((data.users || []).slice(0, 6));
        }
      } catch (error) {
        console.error("HOMEPAGE COMMUNITY ERROR:", error);
      }
    };

    fetchCommunity();
  }, []);

  const handleCardClick = (userId) => {
    setSelectedCard((current) =>
      current === userId ? null : userId
    );
  };

  return (
    <section className="bg-gradient-to-b from-emerald-50 to-white px-4 py-14 transition-colors duration-300 dark:from-[#0B2118] dark:to-[#071B14] sm:px-6 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          title="Every Tree Tells a Story"
          subtitle="Every member starts as a Chaser. Through consistency, their tree grows—and so does our forest."
        />

        {users.length > 0 ? (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3 md:gap-8">
            {users.map((user) => {
              const isSelected = selectedCard === user.id;

              return (
                <div
                  key={user.id}
                  onClick={() => handleCardClick(user.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      handleCardClick(user.id);
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border border-transparent bg-white p-4 text-center shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-[#254536] dark:bg-[#10271E] dark:shadow-[0_8px_24px_rgba(0,0,0,0.28)] dark:hover:shadow-[0_16px_32px_rgba(0,0,0,0.4)] sm:p-6 md:p-8 ${
                    isSelected
                      ? "-translate-y-2 shadow-xl ring-2 ring-emerald-500/40 dark:border-[#2DBA4E] dark:shadow-[0_16px_32px_rgba(0,0,0,0.4)]"
                      : ""
                  }`}
                >
                  <div className="mb-3 flex justify-center sm:mb-4">
                    <ConsistencyTree
                      verifiedRuns={user.verifiedRuns}
                      compact={true}
                    />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-[#F1F5F9] sm:text-lg md:text-xl">
                      {user.name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-emerald-600 dark:text-[#4ADE80] sm:mt-2 sm:text-base">
                      {user.rank}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-transparent bg-white p-8 text-center shadow-md dark:border-[#254536] dark:bg-[#10271E] dark:shadow-[0_8px_24px_rgba(0,0,0,0.28)] sm:mt-12 sm:p-12">
            <div className="text-5xl sm:text-6xl">🌱</div>

            <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-[#F1F5F9] sm:text-xl">
              The forest is just beginning.
            </h3>

            <p className="mt-2 text-sm text-gray-500 dark:text-[#A7B8AE] sm:text-base">
              Be one of the first runners to plant a tree.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default CommunityForest;
