import { ShieldCheck } from "lucide-react";

export default function ModeratorPanel() {
  return (
    <div className="panel-page">
      <div className="page-title">
        <p className="eyebrow">COMMUNITY MANAGEMENT</p>
        <h1>Moderator panel</h1>
        <p>Review reports and help keep the community useful and respectful.</p>
      </div>

      <div className="panel-card">
        <ShieldCheck size={28} />
        <h2>Moderation tools</h2>
        <p className="muted-text">Reported questions and answers will appear here when moderation APIs are connected.</p>
      </div>
    </div>
  );
}