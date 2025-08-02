import React from 'react';
import './IssueModal.css';

function IssueModal({ issue, onClose }) {
  if (!issue) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        <h2>{issue.title}</h2>
        <img src={issue.image} alt={issue.title} className="modal-image" />
        <p><strong>Category:</strong> {issue.category}</p>
        <p><strong>Status:</strong> {issue.status}</p>
        <p><strong>Description:</strong> {issue.description}</p>
        <p><strong>Reported On:</strong> {issue.date}</p>
      </div>
    </div>
  );
}

export default IssueModal;
