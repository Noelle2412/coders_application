import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

const ProgressBar = ({ label, percent, color, numerator, denominator }) => (
  <>
    {label}:
    <div className="h-6 w-full bg-gray-500 rounded-full overflow-hidden">
      <div
        className={`h-6 text-white text-center pt-0.5 px-0.5 rounded-full ${color}`}
        style={{ width: `${percent}%` }}
      >
        {percent}% ({numerator}/{denominator})
      </div>
    </div>
  </>
);

const calcPercent = (numerator, denominator) =>
  denominator ? Math.round((100 * numerator) / denominator) : 0;

const CompletedChallenges = () => {
  const [stats, setStats] = useState({
    Easy: { completed: 0, total: 0 },
    Moderate: { completed: 0, total: 0 },
    Hard: { completed: 0, total: 0 },
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchSolvedChallenges = async () => {
      try {
        const data = await apiRequest("/stats/solved-challenges");
        if (isMounted && data) {
          setStats({
            Easy: data.Easy || data.easy || { completed: 0, total: 0 },
            Moderate: data.Moderate || data.moderate || { completed: 0, total: 0 },
            Hard: data.Hard || data.hard || { completed: 0, total: 0 },
          });
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load solved challenges.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchSolvedChallenges();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="shadow-2xl rounded-lg bg-app flex flex-col gap-4 p-4">
      <h2 className="text-2xl text-center">Completed Challenges</h2>
      {isLoading ? (
        <div className="text-sm text-gray-500 text-center">Loading stats...</div>
      ) : error ? (
        <div className="text-sm text-red-500 text-center">{error}</div>
      ) : (
        <>
          <ProgressBar
            label="Easy"
            percent={calcPercent(stats.Easy.completed, stats.Easy.total)}
            color="bg-green-500"
            denominator={stats.Easy.total}
            numerator={stats.Easy.completed}
          />
          <ProgressBar
            label="Moderate"
            percent={calcPercent(stats.Moderate.completed, stats.Moderate.total)}
            color="bg-yellow-500"
            denominator={stats.Moderate.total}
            numerator={stats.Moderate.completed}
          />
          <ProgressBar
            label="Hard"
            percent={calcPercent(stats.Hard.completed, stats.Hard.total)}
            color="bg-red-500"
            denominator={stats.Hard.total}
            numerator={stats.Hard.completed}
          />
        </>
      )}
    </div>
  );
};

export default CompletedChallenges;
