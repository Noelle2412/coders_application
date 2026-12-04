import { useEffect, useState } from "react";
import HeatMap from "@uiw/react-heat-map";
import { useTheme } from "../hooks/hooks";
import { apiRequest } from "../api/client";

const pannelColor = {
  dark: {
    0: "#fadfc3",
    2: "#fcca95",
    4: "#fcbc77",
    10: "#ffaf59",
    20: "#fc9b32",
    30: "#fa5902",
  },
  light: {
    0: "#b89ffc",
    2: "#916afc",
    4: "#7e52f7",
    10: "#6f3cfa",
    20: "#5a1fff",
    30: "#2f03ad",
  },
};

const SubmissionStrikes = () => {
  const { isDark } = useTheme();
  const [dates, setDates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchHeatmap = async () => {
      try {
        const data = await apiRequest("/stats/heatmap");
        if (isMounted) {
          const list = Array.isArray(data) ? data : data.heatmap || data.dates || [];
          setDates(list);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load heatmap data.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchHeatmap();
    return () => {
      isMounted = false;
    };
  }, []);

  const startDate = new Date();
  startDate.setFullYear(startDate.getFullYear() - 1);

  return (
    <div className="shadow-2xl rounded-lg bg-app p-4 flex flex-col align-center">
      <h2 className="text-2xl text-center">Your coding streaks</h2>
      {isLoading ? (
        <div className="text-sm text-gray-500 text-center">Loading heatmap...</div>
      ) : error ? (
        <div className="text-sm text-red-500 text-center">{error}</div>
      ) : (
        <div className="w-full overflow-x-auto">
          <HeatMap
            value={dates}
            width={570}
            rectSize={8}
            startDate={startDate}
            endDate={new Date()}
            style={{ color: isDark ? "#fff" : "#000" }}
            panelColors={isDark ? pannelColor.dark : pannelColor.light}
          />
        </div>
      )}
    </div>
  );
};

export default SubmissionStrikes;
