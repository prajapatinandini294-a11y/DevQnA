import { CheckCircle2 } from "lucide-react";
import VoteButtons from "./VoteButtons";

export default function AnswerCard({ answer, accepted = false }) {
  return (
    <div className={`answer-card ${accepted ? "accepted-answer" : ""}`}>
      <VoteButtons initialVotes={answer.votes} />

      <div className="answer-content">
        {accepted && (
          <div className="accepted-label">
            <CheckCircle2 size={16} /> Accepted answer
          </div>
        )}

        <p>{answer.content}</p>

        <div className="answer-author">
          Answered by <strong>{answer.author}</strong>
          <span> · {answer.date}</span>
        </div>
      </div>
    </div>
  );
}