import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, FileText, ArrowRight } from 'lucide-react';
import { searchPages } from '../data/searchData';

const SearchResults = ({ searchQuery }) => {
  const location = useLocation();
  const urlParams = new URLSearchParams(location.search);
  const queryFromUrl = urlParams.get('q') || '';
  const actualQuery = searchQuery || queryFromUrl;
  const searchResults = searchPages(actualQuery);

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="search-header">
          <Search size={24} className="search-icon" />
          <h1>Search Results</h1>
        </div>
        <p className="page-subtitle">
          {searchResults.length > 0
            ? `Found ${searchResults.length} result${searchResults.length === 1 ? '' : 's'} for: "${actualQuery}"`
            : `No results found for: "${actualQuery}"`
          }
        </p>
      </div>

      <div className="page-content">
        {searchResults.length > 0 ? (
          <section className="content-section">
            <div className="search-results">
              {searchResults.map((result) => (
                <div key={result.id} className="search-result-item">
                  <div className="search-result-header">
                    <div className="search-result-category">
                      {result.category}
                    </div>
                    <div className="search-result-score">
                      {Math.round((result.score / 10) * 100)}% match
                    </div>
                  </div>

                  <Link to={result.path} className="search-result-link">
                    <div className="search-result-content">
                      <h3 className="search-result-title">
                        <FileText size={20} className="result-icon" />
                        {result.title}
                      </h3>
                      <p className="search-result-description">
                        {result.content}
                      </p>
                      <div className="search-result-keywords">
                        {result.keywords.slice(0, 5).map((keyword, idx) => (
                          <span key={idx} className="keyword-tag">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ArrowRight size={20} className="result-arrow" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="content-section">
            <div className="no-results">
              <Search size={48} className="no-results-icon" />
              <h2>No Results Found</h2>
              <p>We couldn't find any pages matching your search. Try:</p>
              <ul className="search-tips">
                <li>Using different keywords</li>
                <li>Checking your spelling</li>
                <li>Using more general terms</li>
                <li>Browsing the menu categories</li>
              </ul>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
