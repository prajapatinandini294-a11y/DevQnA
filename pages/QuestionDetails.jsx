
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import VoteButtons from "../components/VoteButtons";
import AnswerCard from "../components/AnswerCard";
import TagBadge from "../components/TagBadge";
import { MessageSquare } from "lucide-react";
import { getQuestionById, createAnswer } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function QuestionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [answerText, setAnswerText] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const fetchQuestion = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getQuestionById(id);
      const data = response.question || response.data || response;

      setQuestion(data);
      setAnswers(Array.isArray(data.answers) ? data.answers : []);
    } catch (err) {
      setError(err.message || "Unable to load question.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestion();
  }, [id]);

  const handleAnswerSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (answerText.trim().length < 5) {
      setError("Please write an answer with at least 5 characters.");
      return;
    }

    try {
      setSubmitting(true);

      await createAnswer(id, answerText.trim());

      setAnswerText("");
      await fetchQuestion();

      alert("Answer posted successfully!");
    } catch (err) {
      setError(err.message || "Unable to post answer.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="details-page">Loading question...</div>;
  }

  if (error && !question) {
    return (
      <div className="details-page">
        <Link to="/" className="back-link">
          ← Back to questions
        </Link>
        <p className="auth-error">{error}</p>
      </div>
    );
  }

  if (!question) {
    return <div className="details-page">Question not found.</div>;
  }

  const authorName =
    question.author?.name ||
    question.user?.name ||
    (typeof question.author === "string" ? question.author : null) ||
    (typeof question.user === "string" ? question.user : null) ||
    "Anonymous";

  const tags = Array.isArray(question.tags) ? question.tags : [];

  return (
    <div className="details-page">
      <Link to="/" className="back-link">
        ← Back to questions
      </Link>

      <div className="details-header">
        <div>
          <p className="eyebrow">QUESTION #{id}</p>
          <h1>{question.title || "Untitled question"}</h1>
        </div>

        <Link to="/ask" className="ask-button">
          Ask question
        </Link>
      </div>

      <div className="detail-question">
        <VoteButtons
          initialVotes={question.votes || 0}
          contentId={question._id || question.id}
          contentType="question"
        />

        <div className="detail-content">
          <p>{question.description || "No description available."}</p>

          <div className="tags-row">
            {tags.map((tag, index) => (
              <TagBadge
                key={index}
                tag={typeof tag === "string" ? tag : tag?.name || ""}
              />
            ))}
          </div>

          <div className="detail-meta">
            Asked by <strong>{authorName}</strong>
            {" · "}
            {question.views || 0} views
          </div>
        </div>
      </div>

      <div className="answers-heading">
        <h2>
          <MessageSquare size={20} /> {answers.length} Answers
        </h2>
      </div>

      {answers.map((answer, index) => (
        <AnswerCard
          key={answer._id || answer.id || index}
          answer={{
            id: answer._id || answer.id,
            votes: answer.votes || 0,
            author:
              answer.author?.name ||
              answer.user?.name ||
              (typeof answer.author === "string" ? answer.author : null) ||
              (typeof answer.user === "string" ? answer.user : null) ||
              "Anonymous",
            date: answer.createdAt
              ? new Date(answer.createdAt).toLocaleDateString()
              : "",
            content: answer.content || ""
          }}
          accepted={answer.isAccepted || false}
        />
      ))}

      {answers.length === 0 && (
        <p>No answers yet. Be the first to help!</p>
      )}

      <form className="form-card answer-form" onSubmit={handleAnswerSubmit}>
        <h3>Your answer</h3>

        <textarea
          rows="5"
          value={answerText}
          onChange={(e) => setAnswerText(e.target.value)}
          placeholder="Write a helpful answer..."
          required
        />

        {error && <p className="auth-error">{error}</p>}

        <button
          type="submit"
          className="ask-button submit-question"
          disabled={submitting}
        >
          {submitting ? "Posting answer..." : "Post answer"}
        </button>
      </form>
    </div>
  );
}
