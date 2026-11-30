import { BsCheck2Circle } from "react-icons/bs";
import { LuFileSpreadsheet } from "react-icons/lu";
import { FaRegHourglass } from "react-icons/fa";
import { IconContext } from "react-icons/lib";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth, useTheme } from "../hooks/hooks";
import { useGetChallengesQuery } from "../redux/api/gqlApi";

function Tooltip({ text, children }) {
  const [visible, setVisible] = useState(false);
  return (
    <span
      className="relative flex items-center"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}>
      {children}

      {visible && (
        <span className="absolute z-10 -left-2 bottom-2 p-1 border border-gray-400 rounded-md bg-gray-700 text-white text-xs ">
          {text}{" "}
        </span>
      )}
    </span>
  );
}

const ChallengesList = ({ category = null }) => {
  const { isDark } = useTheme();
  const { token } = useAuth();
  // Challenges are tailored to the logged in coder (status, solution rate), so the
  // token is required; the category filter is sent to the server.
  const {
    data: challenges = [],
    isLoading,
    isError,
    error,
  } = useGetChallengesQuery({ category }, { skip: !token });

  if (!token) {
    return <p>Please sign in to see the challenges.</p>;
  }
  if (isLoading) {
    return <p>Loading challenges...</p>;
  }
  if (isError) {
    return (
      <p className="text-red-500">
        Could not load challenges: {error?.message || "unknown error"}
      </p>
    );
  }
  if (challenges.length === 0) {
    return <p>No challenges found.</p>;
  }

  return (
    <table className="text-center">
      <thead className="bg-navbar">
        <tr className="font-bold" key="Header">
          <td className="pt-3 pb-2 mx-2" key="Status Header">
            Status
          </td>
          <td className="pt-3 pb-2 mx-2" key="Title Header">
            Title
          </td>
          <td className="pt-3 pb-2 mx-2" key="Category Header">
            Category
          </td>
          <td className="pt-3 pb-2 mx-2" key="Difficulty Header">
            Difficulty
          </td>
          <td className="pt-3 pb-2 mx-2" key="Solution Header">
            Solution Rate
          </td>
        </tr>
      </thead>
      <tbody>
        {challenges.map((challenge) => {
          return (
            <tr className="border-b border-navbar" key={challenge._id}>
              <td
                className="pt-3 pb-2 flex justify-center"
                key={challenge._id + ": Status"}>
                <Tooltip text={challenge.status}>
                  {challenge.status === "Completed" ? (
                    <IconContext.Provider
                      value={{
                        style: {
                          verticalAlign: "middle",
                          color: isDark ? "lime" : "darkgreen",
                          fontSize: "1.5rem",
                        },
                      }}>
                      <BsCheck2Circle />
                    </IconContext.Provider>
                  ) : challenge.status === "Attempted" ? (
                    <IconContext.Provider
                      value={{
                        style: {
                          verticalAlign: "middle",
                          color: isDark ? "lightblue" : "blue",
                          fontSize: "1.5rem",
                        },
                      }}>
                      <LuFileSpreadsheet />
                    </IconContext.Provider>
                  ) : (
                    <IconContext.Provider
                      value={{
                        style: {
                          verticalAlign: "middle",
                          color: isDark ? "yellow" : "orange",
                          fontSize: "1.5rem",
                        },
                      }}>
                      <FaRegHourglass />
                    </IconContext.Provider>
                  )}
                </Tooltip>
              </td>
              <td className="pt-3 pb-2" key={challenge._id + ": Title"}>
                <Link
                  to={`/workspace/${challenge._id}`}
                  className="hover:underline">
                  {challenge.title}
                </Link>
              </td>
              <td className="pt-3 pb-2" key={challenge._id + ": Category"}>
                {challenge.category}
              </td>
              <td className="pt-3 pb-2" key={challenge._id + ": Difficulty"}>
                {challenge.level}
              </td>
              <td className="pt-3 pb-2" key={challenge._id + ": Solution Rate"}>
                {`${Math.round(challenge.solution_rate ?? 0)}%`}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default ChallengesList;
