import { useEffect, useState } from "react";
import { apiRequest } from "../../api/client";

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchLeaderboard = async () => {
      try {
        const data = await apiRequest("/leaderboard/");
        if (isMounted) {
          const list = Array.isArray(data) ? data : data.leaderboard || [];
          setLeaderboardData(list);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load leaderboard.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchLeaderboard();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="flex flex-col items-stretch gap-4 m-2">
      <h2 className="text-2xl p-8">Leaderboard</h2>
      {isLoading ? (
        <div className="text-sm text-gray-500 px-8">Loading leaderboard...</div>
      ) : error ? (
        <div className="text-sm text-red-500 px-8">{error}</div>
      ) : (
        <table className="shadow-lg text-center">
          <thead>
            <tr>
              <td className="py-4">Rank</td>
              <td>Name</td>
              <td>Score</td>
              <td>Solved Challenges</td>
            </tr>
          </thead>
          <tbody>
            {leaderboardData.map((entry, index) => (
              <tr
                key={entry.id || entry._id || index}
                className="border-b border-navbar">
                <td className="py-3">{entry.rank ?? index + 1}</td>
                <td>
                  {entry.first_name || entry.firstName}{" "}
                  {entry.last_name || entry.lastName}
                </td>
                <td>{entry.score}</td>
                <td>
                  {entry.solved_challenges ?? entry.solvedChallenges ?? 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Leaderboard;
