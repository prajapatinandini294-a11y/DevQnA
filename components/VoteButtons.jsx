
import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { voteContent } from "../services/api";

export default function VoteButtons({
  initialVotes = 0,
  contentId,
  contentType = "question"
}) {
  const [votes, setVotes] = useState(initialVotes);
  const [voted, setVoted] = useState(0);
  const [loading, setLoading] = useState(false);

  async function handleVote(direction) {
    if (loading) return;

    const previousVote = voted;
    const newVote = previousVote === direction ? 0 : direction;

    setVotes((current) => current + newVote - previousVote);
    setVoted(newVote);
    setLoading(true);

    try {
      const voteData = {
        voteType: direction === 1 ? "upvote" : "downvote",
        ...(contentType === "question"
          ? { questionId: contentId }
          : { answerId: contentId })
      };

      await voteContent(voteData);
    } catch (error) {
      setVotes((current) => current - newVote + previousVote);
      setVoted(previousVote);
      alert(error.message || "Unable to save vote. Please log in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="vote-buttons">
      <button
        type="button"
        onClick={() => handleVote(1)}
        className={voted === 1 ? "vote-active" : ""}
        aria-label="Upvote"
        disabled={loading || !contentId}
      >
        <ChevronUp size={22} />
      </button>

      <strong>{votes}</strong>

      <button
        type="button"
        onClick={() => handleVote(-1)}
        className={voted === -1 ? "vote-active" : ""}
        aria-label="Downvote"
        disabled={loading || !contentId}
      >
        <ChevronDown size={22} />
      </button>
    </div>
  );
}
