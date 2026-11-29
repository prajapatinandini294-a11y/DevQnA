
import { Link } from "react-router-dom";
import { MessageCircle, Eye, ThumbsUp } from "lucide-react";

export default function QuestionCard({ question }) {
  if (!question) return null;

  const authorName =
    question.user?.name ||
    question.author?.name ||
    (typeof question.user === "string" ? question.user : null) ||
    (typeof question.author === "string" ? question.author : null) ||
    "Anonymous";

  const questionId = question._id || question.id;

  const tags = Array.isArray(question.tags) ? question.tags : [];

  return (
    <article className="question-card">
      <div className="question-stats">
        <div>
          <ThumbsUp size={15} />
          <span>{question.votes ?? question.voteCount ?? 0}</span>
        </div>

        <div>
          <MessageCircle size={15} />
          <span>
            {question.answers?.length ?? question.answerCount ?? 0}
          </span>
        </div>

        <div>
          <Eye size={15} />
          <span>{question.views ?? 0}</span>
        </div>
      </div>

      <div className="question-content">
        {questionId ? (
          <Link to={`/question/${questionId}`} className="question-title">
            {question.title || "Untitled question"}
          </Link>
        ) : (
          <span className="question-title">
            {question.title || "Untitled question"}
          </span>
        )}

        <p className="question-description">
          {question.description || "No description available."}
        </p>

        {tags.length > 0 && (
          <div className="question-tags">
            {tags.map((tag, index) => (
              <span className="tag" key={index}>
                {typeof tag === "string" ? tag : tag?.name || ""}
              </span>
            ))}
          </div>
        )}

        <div className="question-footer">
          <span className="question-author">
            Asked by {authorName}
          </span>

          <span className="question-date">
            {question.createdAt
              ? new Date(question.createdAt).toLocaleDateString()
              : ""}
          </span>
        </div>
      </div>
    </article>
  );
}
