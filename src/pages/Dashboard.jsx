import { useNavigate } from "react-router-dom";
import IssueCard from "../components/IssueCard";

function Dashboard({ issues }) {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Jane Hanover</h1>
      <p>DOB: 01/24/1976 · Age 48</p>

      <h2>Issues</h2>
      {issues.map((issue) => (
        <IssueCard
          key={issue.id}
          name={issue.name}
          status={issue.status}
          onClick={() => navigate(`/issues/${issue.id}`)}
        />
      ))}
    </div>
  );
}

export default Dashboard;