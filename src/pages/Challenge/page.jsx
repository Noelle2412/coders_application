import { useParams } from "react-router-dom";
import Split from "@uiw/react-split";
import ChallengeDescription from "../../components/ChallengeDescription";
import Playground from "../../components/Playground";
import { useAuth } from "../../hooks/hooks";
import { useGetChallengeByIdQuery } from "../../redux/api/gqlApi";

const Challenge = () => {
  const { challengeId } = useParams();
  const { token } = useAuth();
  const {
    data: challenge,
    isLoading,
    isError,
    error,
  } = useGetChallengeByIdQuery(challengeId, { skip: !token });

  if (!token) {
    return <p className="p-4">Please sign in to open a challenge.</p>;
  }
  if (isLoading) {
    return <p className="p-4">Loading challenge...</p>;
  }
  if (isError || !challenge) {
    return (
      <p className="p-4 text-red-500">
        Could not load the challenge: {error?.message || "unknown error"}
      </p>
    );
  }

  return (
    <Split mode="horizontal" visible={true} className="p-4">
      <ChallengeDescription challenge={challenge} />
      {/* key: reset the editor state when another challenge is opened */}
      <Playground key={challenge._id} challenge={challenge} />
    </Split>
  );
};

export default Challenge;
