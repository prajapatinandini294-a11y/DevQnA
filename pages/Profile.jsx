import { Award, MessageSquare, ThumbsUp } from "lucide-react";

export default function Profile() {
  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">N</div>
        <div>
          <p className="eyebrow">COMMUNITY MEMBER</p>
          <h1>Nandini</h1>
          <p>Developer community member · Joined November 2026</p>
        </div>
      </div>

      <div className="stats-grid profile-stats">
        <div className="stat-card">
          <Award size={20} />
          <div><p>Reputation</p><h3>120</h3></div>
        </div>
        <div className="stat-card">
          <MessageSquare size={20} />
          <div><p>Questions</p><h3>8</h3></div>
        </div>
        <div className="stat-card">
          <ThumbsUp size={20} />
          <div><p>Answers</p><h3>14</h3></div>
        </div>
      </div>

      <div className="panel-card">
        <h2>Recent activity</h2>
        <p className="muted-text">Your questions and answers will appear here.</p>
      </div>
    </div>
  );
}