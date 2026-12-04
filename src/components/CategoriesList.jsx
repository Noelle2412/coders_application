import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";

const CategoriesList = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchCategories = async () => {
      try {
        const data = await apiRequest("/challenges/categories");
        if (isMounted) {
          const list = Array.isArray(data) ? data : data.categories || [];
          setCategories(list);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load categories.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <div className="text-sm text-gray-500">Loading categories...</div>;
  }

  if (error) {
    return <div className="text-sm text-red-500">{error}</div>;
  }

  return (
    <div className="flex flex-row gap-2 flex-wrap">
      <button
        className="bg-navbar p-3 rounded-2xl"
        key="All"
        onClick={() => {}}>
        All
      </button>
      {categories.map((category) => (
        <button className="bg-navbar p-3 rounded-2xl" key={category}>
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoriesList;
