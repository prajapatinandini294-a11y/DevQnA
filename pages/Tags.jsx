
import { Link } from "react-router-dom";
import { Tag } from "lucide-react";

const tagList = [
  { name: "javascript", count: 324, description: "Questions about the JavaScript programming language." },
  { name: "react", count: 216, description: "Building user interfaces with React." },
  { name: "nodejs", count: 183, description: "Server-side JavaScript using Node.js." },
  { name: "mongodb", count: 142, description: "Document database queries, schemas and operations." },
  { name: "css", count: 128, description: "Styling web pages and layouts." },
  { name: "python", count: 115, description: "Python programming and related tools." },
  { name: "express", count: 96, description: "Web frameworks and APIs with Express." },
  { name: "html", count: 88, description: "Markup, semantic structure and HTML." },
  { name: "java", count: 76, description: "Java language and JVM development." },
  { name: "git", count: 64, description: "Version control and Git workflows." },
  { name: "sql", count: 53, description: "SQL queries and relational databases." },
  { name: "beginners", count: 48, description: "Programming questions for beginners." },
];

export default function Tags() {
  return (
    <div className="tags-page">
      <div className="page-title">
        <p className="eyebrow">DISCOVER TOPICS</p>
        <h1>Explore tags</h1>
        <p>Browse questions by technologies, languages and tools.</p>
      </div>

      <div className="tags-grid">
        {tagList.map((tag) => (
          <div className="tag-card" key={tag.name}>
            <Tag size={18} />

            <h3>{tag.name}</h3>

            <p>{tag.description}</p>

            <span>{tag.count} questions</span>

            <Link
              to={`/?tag=${encodeURIComponent(tag.name)}`}
              className="tag-link"
            >
              Explore questions →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
