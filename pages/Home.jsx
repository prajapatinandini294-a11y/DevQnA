
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import {
  TrendingUp,
  MessageCircle,
  Users,
  CircleHelp,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react";

import QuestionCard from "../components/QuestionCard";
import SearchBar from "../components/SearchBar";
import { getAllQuestions } from "../services/api";

const QUESTIONS_PER_PAGE = 10;

export default function Home({ unansweredOnly = false }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedTag = searchParams.get("tag") || "";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Latest");
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  // Fetch questions from backend
  const fetchQuestions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllQuestions();

      const questionList = Array.isArray(response)
        ? response
        : response.questions || response.data || [];

      if (!Array.isArray(questionList)) {
        throw new Error("Invalid questions response from server.");
      }

      setQuestions(questionList);

    } catch (err) {
      console.error("Questions loading error:", err);

      setQuestions([]);
      setError(err.message || "Unable to load questions.");

    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuestions();
  }, [fetchQuestions]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [selectedTag, search, sort, unansweredOnly]);

  // Filter and sort questions
  const filteredQuestions = useMemo(() => {
    let result = [...questions];

    // Tag filtering
    if (selectedTag) {
      result = result.filter((question) => {
        const tags = Array.isArray(question.tags)
          ? question.tags
          : [];

        return tags.some((tag) => {
          const tagName =
            typeof tag === "string"
              ? tag
              : tag?.name || "";

          return tagName.toLowerCase() === selectedTag.toLowerCase();
        });
      });
    }

    // Unanswered filtering
    if (unansweredOnly) {
      result = result.filter((question) => {
        const answerCount =
          question.answerCount ??
          question.answers?.length ??
          0;

        return answerCount === 0;
      });
    }

    // Search filtering
    if (search.trim()) {
      const searchText = search.trim().toLowerCase();

      result = result.filter((question) => {
        const tags = Array.isArray(question.tags)
          ? question.tags.map((tag) =>
              typeof tag === "string"
                ? tag
                : tag?.name || ""
            ).join(" ")
          : "";

        const searchableText = `
          ${question.title || ""}
          ${question.description || ""}
          ${tags}
        `.toLowerCase();

        return searchableText.includes(searchText);
      });
    }

    // Sorting
    if (sort === "Most votes") {
      result.sort(
        (a, b) => (b.votes || 0) - (a.votes || 0)
      );

    } else if (sort === "Most answered") {
      result.sort(
        (a, b) =>
          (b.answerCount ?? b.answers?.length ?? 0) -
          (a.answerCount ?? a.answers?.length ?? 0)
      );

    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [questions, selectedTag, unansweredOnly, search, sort]);

  // Pagination
  const totalPages = Math.ceil(
    filteredQuestions.length / QUESTIONS_PER_PAGE
  );

  const paginatedQuestions = filteredQuestions.slice(
    (page - 1) * QUESTIONS_PER_PAGE,
    page * QUESTIONS_PER_PAGE
  );

  // Clear selected tag
  const clearTagFilter = () => {
    setSearchParams({});
  };

  // Change page
  const changePage = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);

      document.querySelector(".questions-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Statistics
  const totalAnswers = questions.reduce(
    (total, question) =>
      total +
      (question.answerCount ??
        question.answers?.length ??
        0),
    0
  );

  const questionsToday = questions.filter((question) => {
    if (!question.createdAt) return false;

    return (
      new Date(question.createdAt).toDateString() ===
      new Date().toDateString()
    );
  }).length;

  return (
    <div className="home-page">

      {/* Welcome Section */}
      <div className="welcome-row">
        <div>
          <p className="eyebrow">DEVELOPER COMMUNITY</p>

          <h1>
            {unansweredOnly
              ? "Unanswered questions"
              : selectedTag
                ? `Questions tagged "${selectedTag}"`
                : "Good evening, developer."}
          </h1>

          <p className="welcome-subtitle">
            {selectedTag
              ? `Explore questions related to ${selectedTag}.`
              : unansweredOnly
                ? "Questions waiting for a helpful answer."
                : "Explore questions, share knowledge, and learn something new."}
          </p>
        </div>

        <Link
          to={
            selectedTag
              ? `/ask?tag=${encodeURIComponent(selectedTag)}`
              : "/ask"
          }
          className="ask-button"
        >
          + Ask a question
        </Link>
      </div>

      {/* Dashboard Statistics */}
      {!unansweredOnly && (
        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon">
              <CircleHelp size={19} />
            </div>

            <div>
              <p>Total questions</p>
              <h3>{questions.length}</h3>
              <span>Community questions</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <MessageCircle size={19} />
            </div>

            <div>
              <p>Total answers</p>
              <h3>{totalAnswers}</h3>
              <span>Shared solutions</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Users size={19} />
            </div>

            <div>
              <p>Members</p>
              <h3>Community</h3>
              <span>Growing community</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <TrendingUp size={19} />
            </div>

            <div>
              <p>Questions today</p>
              <h3>{questionsToday}</h3>
              <span>Asked today</span>
            </div>
          </div>

        </div>
      )}

      {/* Questions Section */}
      <div className="questions-section">

        <div className="questions-heading">
          <div>
            <h2>
              {selectedTag
                ? `${selectedTag} Questions`
                : unansweredOnly
                  ? "Waiting for answers"
                  : "Explore questions"}
            </h2>

            <p>
              {filteredQuestions.length} questions found
            </p>
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="Latest">Latest</option>
            <option value="Most votes">Most votes</option>
            <option value="Most answered">Most answered</option>
          </select>
        </div>

        {/* Selected Tag */}
        {selectedTag && (
          <div className="selected-tag-filter">
            <span>
              Selected tag: <strong>{selectedTag}</strong>
            </span>

            <button
              type="button"
              onClick={clearTagFilter}
            >
              <X size={15} />
              Clear filter
            </button>
          </div>
        )}

        {/* Search */}
        <SearchBar
          value={search}
          onChange={setSearch}
        />

        {/* Question List */}
        <div className="question-list">

          {loading && (
            <p>Loading questions...</p>
          )}

          {!loading && error && (
            <div className="empty-state">
              <h3>Unable to load questions</h3>
              <p>{error}</p>

              <button
                type="button"
                onClick={fetchQuestions}
              >
                Try again
              </button>
            </div>
          )}

          {!loading &&
            !error &&
            paginatedQuestions.map((question) => (
              <QuestionCard
                key={question._id || question.id}
                question={question}
              />
            ))}

          {!loading &&
            !error &&
            filteredQuestions.length === 0 && (
              <div className="empty-state">
                <CircleHelp size={32} />

                <h3>
                  {selectedTag
                    ? `No questions found for "${selectedTag}"`
                    : "No questions found"}
                </h3>

                <p>
                  Try another tag or search, or ask the first question.
                </p>

                {selectedTag && (
                  <button
                    type="button"
                    onClick={clearTagFilter}
                  >
                    Show all questions
                  </button>
                )}

                <Link
                  to="/ask"
                  className="ask-button"
                >
                  Ask a question
                </Link>
              </div>
            )}

        </div>

        {/* Pagination */}
        {!loading &&
          !error &&
          totalPages > 1 && (
            <div className="pagination">

              <button
                type="button"
                disabled={page === 1}
                onClick={() => changePage(page - 1)}
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <div className="pagination-info">
                Page <strong>{page}</strong> of{" "}
                <strong>{totalPages}</strong>
              </div>

              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => changePage(page + 1)}
              >
                Next
                <ChevronRight size={17} />
              </button>

            </div>
          )}

      </div>
    </div>
  );
}
