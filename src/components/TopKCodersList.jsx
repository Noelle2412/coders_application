import { useEffect, useState } from "react";
import { renderAvatar } from "../../utils/RenderAvatar";
import { apiRequest } from "../api/client";

const TopKCodersList = () => {
  const [coders, setCoders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchTopCoders = async () => {
      try {
        const data = await apiRequest("/leaderboard/top");
        if (isMounted) {
          const list = Array.isArray(data) ? data : data.coders || data.topCoders || [];
          setCoders(list);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load top coders.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchTopCoders();
    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <div className="text-sm text-gray-500">Loading top coders...</div>;
  }

  if (error) {
    return <div className="text-sm text-red-500">{error}</div>;
  }

  return (
    <div>
      <h2 className="text-2xl"> Top {coders.length} Coders</h2>
      <div className="flex flex-col gap-4">
        {coders.map((coder) => {
          const firstName = coder.first_name || coder.firstName || "";
          const lastName = coder.last_name || coder.lastName || "";
          const avatarUrl = coder.avatar_url || coder.avatar;
          return (
            <div
              className="shadow-lg flex flex-row items-center justify-between p-2"
              key={coder.id || coder._id}>
              <div className="flex flex-row gap-4 items-center">
                {renderAvatar(36, {
                  id: coder.id || coder._id,
                  avatar: avatarUrl,
                  first_name: firstName,
                  last_name: lastName,
                })}
                {firstName} {lastName}
              </div>
              <p className="text-gray-500 right-0">Score: {coder.score}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopKCodersList;
