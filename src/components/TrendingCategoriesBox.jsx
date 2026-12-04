import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

const TrendingCategoriesBox = () => {
  const [trendingCategories, setTrendingCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchTrendingCategories = async () => {
      try {
        const data = await apiRequest("/stats/trending-categories");
        if (isMounted) {
          const list = Array.isArray(data)
            ? data
            : data.trendingCategories || data.categories || [];
          setTrendingCategories(list);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load trending categories.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchTrendingCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="my-4 shadow-lg p-4">
      <h2 className="text-2xl">Trending Categories</h2>
      {isLoading ? (
        <div className="text-sm text-gray-500 mt-2">Loading categories...</div>
      ) : error ? (
        <div className="text-sm text-red-500 mt-2">{error}</div>
      ) : (
        <div className="flex flex-row gap-4 flex-wrap">
          {trendingCategories.map((category) => (
            <button
              className="bg-navbar rounded-full p-4 pb-3"
              key={category.category}>
              {category.category}
              <span className="bg-teal-500 rounded-full px-2 pt-1 ml-2">
                {category.count}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrendingCategoriesBox;
