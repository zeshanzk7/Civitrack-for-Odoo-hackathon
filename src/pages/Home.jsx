import React, { useState } from 'react';
import IssueCard from '../components/IssueCard';
import IssueModal from '../components/IssueModal';
import FilterBar from '../components/FilterBar';
import MapView from '../components/MapView';
import { mockIssues } from '../data/mockData';
import './Home.css';

function Home() {
  const [issues, setIssues] = useState(mockIssues);
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [filters, setFilters] = useState({ category: '', status: '', distance: '', search: '' });

  const filteredIssues = issues.filter((issue) => {
    return (
      (!filters.category || issue.category === filters.category) &&
      (!filters.status || issue.status === filters.status) &&
      (!filters.search || issue.title.toLowerCase().includes(filters.search.toLowerCase()))
    );
  });

  return (
    <div className="home-page">
      <FilterBar filters={filters} setFilters={setFilters} />

      <div className="content-section">
        <div className="issues-list">
          {filteredIssues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} onClick={setSelectedIssue} />
          ))}
        </div>

        <MapView issues={filteredIssues} />
      </div>

      <IssueModal issue={selectedIssue} onClose={() => setSelectedIssue(null)} />
    </div>
  );
}

export default Home;