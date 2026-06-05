function IssueCard({ name, status, isSelected, onClick }) {
  const dotColor = {
    Monitoring: "#c28840",
    Active: "#2e8f97",
    Resolved: "#999999",
  };

  return (
    <div
      onClick={onClick}
      style={{
        padding: 12,
        border: "1px solid #ddd",
        borderRadius: 8,
        marginBottom: 8,
        background: isSelected ? "#f6ede4" : "white",
        cursor: "pointer",
      }}
    >
      <span style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: dotColor[status],
        marginRight: 8,
      }} />
      <strong>{name}</strong> — {status}
    </div>
  );
}

export default IssueCard;