
import { Link } from 'react-router-dom';
import { poems } from '../data/poems';
import { useState } from 'react';

export default function PoemsList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedType, setSelectedType] = useState('all');

  const years = [...new Set(
    poems.map((poem) => new Date(poem.date).getFullYear())
  )].sort((a, b) => b - a);

  const types = [
    'poetry',
    'writing',
    
  ];

  const filtered = poems
    .filter((poem) => {
      const query = searchQuery.toLowerCase();

      const matchesSearch =
        poem.title.toLowerCase().includes(query) ||
        poem.content.toLowerCase().includes(query);

      const matchesYear =
        selectedYear === 'all' ||
        new Date(poem.date).getFullYear().toString() === selectedYear;

      const matchesType =
        selectedType === 'all' ||
        poem.type === selectedType;

      return matchesSearch && matchesYear && matchesType;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatType = (type) => {
    if (!type) return 'WRITING';

    return type.toUpperCase();
  };

  return (
    <div className="archive">

      {/* Search + year */}
      <div className="archive-toolbar">

        <input
          type="text"
          placeholder="Search poems..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-box"
          aria-label="Search poems"
        />

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="year-filter"
          aria-label="Filter by year"
        >
          <option value="all">All years</option>

          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

      </div>


      {/* Type filters */}
      <div className="type-filters">

        <button
          className={`type-filter ${
            selectedType === 'all' ? 'active' : ''
          }`}
          onClick={() => setSelectedType('all')}
        >
          ALL
        </button>

        {types.map((type) => (
          <button
            key={type}
            className={`type-filter ${
              selectedType === type ? 'active' : ''
            }`}
            onClick={() => setSelectedType(type)}
          >
            {formatType(type)}
          </button>
        ))}

      </div>


      {/* Archive */}
      <div className="archive-list">

        {filtered.map((poem) => (
          <Link
            to={`/poem/${poem.id}`}
            key={poem.id}
            className="card"
          >

            <div className="card-meta">
              <span>{formatDate(poem.date)}</span>

              <span>
                {formatType(poem.type)}
              </span>
            </div>

            <h2>{poem.title}</h2>

          </Link>
        ))}


        {filtered.length === 0 && (
          <div className="archive-empty">
            No writings found.
          </div>
        )}

      </div>

    </div>
  );
}