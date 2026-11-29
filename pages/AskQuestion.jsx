
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CircleHelp } from "lucide-react";
import { createQuestion } from "../services/api";

export default function AskQuestion() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (title.trim().length < 10 || description.trim().length < 20) {
      setError("Title must be 10+ characters and details 20+ characters.");
      return;
    }

    const tagList = [...new Set(
      tags.split(",")
        .map(tag => tag.trim().toLowerCase())
        .filter(Boolean)
    )];

    if (tagList.length > 5) {
      setError("You can add a maximum of 5 tags.");
      return;
    }

    try {
      setLoading(true);

      await createQuestion({
        title: title.trim(),
        description: description.trim(),
        tags: tagList
      });

      alert("Question posted successfully!");
      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to post question.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={17} /> Back to questions
      </Link>

      <div className="form-heading">
        <p className="eyebrow">COMMUNITY CONTRIBUTION</p>
        <h1>Ask a question</h1>
        <p>Be specific and include enough details to help others understand your problem.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <label>Question title</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Why does my React component re-render?"
          required
        />
        <small>Keep your title clear and specific.</small>

        <label>Details</label>
        <textarea
          rows="7"
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Describe what you tried, what you expected and what happened..."
          required
        />
        <small>Include error messages or code context if helpful.</small>

        <label>Tags</label>
        <input
          value={tags}
          onChange={e => setTags(e.target.value)}
          placeholder="react, javascript, css (separated by commas)"
        />
        <small>Add up to 5 tags that describe your question.</small>

        <div className="question-tips">
          <CircleHelp size={19} />
          <div>
            <strong>Writing a good question</strong>
            <p>Search for similar questions first, keep it focused, and share a minimal example.</p>
          </div>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <button
          type="submit"
          className="ask-button submit-question"
          disabled={loading}
        >
          {loading ? "Posting question..." : "Post question"}
        </button>
      </form>
    </div>
  );
}
