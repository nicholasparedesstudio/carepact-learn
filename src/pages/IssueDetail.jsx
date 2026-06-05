import { useParams, useNavigate } from "react-router-dom";

function IssueDetail({ issues }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const issue = issues.find((i) => i.id === id);

  if (!issue) return <p style={{ padding: 40 }}>Issue not found.</p>;

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <button onClick={() => navigate("/")}>← Back to issues</button>
      <h1>{issue.name}</h1>
      <p>Status: {issue.status}</p>
    </div>
  );
}

export default IssueDetail;