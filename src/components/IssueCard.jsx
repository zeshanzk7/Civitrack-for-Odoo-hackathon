import React from 'react';
import './IssueCard.css';

function IssueCard({ issue, onClick }) {
  return (
    <div className="issue-card" onClick={() => onClick(issue)}>
      <img src={issue.image} alt={issue.title} className="issue-image" />
      <div className="issue-details">
        <h3>{issue.title}</h3>
        <p>{issue.description}</p>
        <div className="issue-meta">
          <span className={`status ${issue.status.toLowerCase().replace(' ', '-')}`}>{issue.status}</span>
          <small>{issue.date}</small>
        </div>
      </div>
    </div>
  );
}

export default IssueCard;