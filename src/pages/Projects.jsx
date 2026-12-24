import { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

const FALLBACK = [
  {
    id: 1,
    name: 'knn-interactive-classroom',
    description: 'Interactive KNN classification in 2D, 3D and 4D with adjustable voting and CSV upload.',
    stargazers_count: 0,
    language: 'Python',
    html_url: 'https://github.com/drashti8175/knn-interactive-classroom',
  },
  {
    id: 2,
    name: 'VisionFlow-AI',
    description: 'AI meeting assistant for transcription, summaries, action items and semantic search.',
    stargazers_count: 0,
    language: 'Python',
    html_url: 'https://github.com/drashti8175/VisionFlow-AI',
  },
  {
    id: 3,
    name: 'PhishGuard-AI',
    description: 'ML-based phishing detection with FastAPI + React.',
    stargazers_count: 0,
    language: 'Python',
    html_url: 'https://github.com/drashti8175/PhishGuard-AI',
  },
  {
    id: 4,
    name: 'ecopolicy-ai',
    description: 'Climate policy scenario simulator for 85+ Indian cities.',
    stargazers_count: 0,
    language: 'TypeScript',
    html_url: 'https://github.com/drashti8175/ecopolicy-ai',
  },
  {
    id: 5,
    name: 'FINAL_SGP__PROJECT',
    description: 'MediCore clinic management system with role-based access, JWT and Socket.IO queues.',
    stargazers_count: 0,
    language: 'JavaScript',
    html_url: 'https://github.com/drashti8175/FINAL_SGP__PROJECT',
  },
  {
    id: 6,
    name: 'Foodie-App',
    description: 'React Native recipe app with categories, favorites and personal recipe management.',
    stargazers_count: 0,
    language: 'JavaScript',
    html_url: 'https://github.com/drashti8175/Foodie-App',
  },
  {
    id: 7,
    name: '-itue301-exam-24CE079-Batch-D1',
    description: 'BiteBliss full-stack food ordering app with restaurant search and order tracking.',
    stargazers_count: 0,
    language: 'JavaScript',
    html_url: 'https://github.com/drashti8175/-itue301-exam-24CE079-Batch-D1',
  },
  {
    id: 8,
    name: '-itue301--exam-24CE079-D1',
    description: 'SwiftParcel courier management platform for parcel booking, hubs and tracking.',
    stargazers_count: 0,
    language: 'JavaScript',
    html_url: 'https://github.com/drashti8175/-itue301--exam-24CE079-D1',
  },
  {
    id: 9,
    name: 'spacex-falcon9-capstone',
    description: 'Exploratory analysis and classification models for Falcon 9 first-stage landing prediction.',
    stargazers_count: 0,
    language: 'Jupyter Notebook',
    html_url: 'https://github.com/drashti8175/spacex-falcon9-capstone',
  },
  {
    id: 10,
    name: '100_days_100_web_project',
    description: 'A series of small web projects using HTML, CSS and JavaScript.',
    stargazers_count: 0,
    language: 'JavaScript',
    html_url: 'https://github.com/drashti8175/100_days_100_web_project',
  },
  {
    id: 11,
    name: 'Portfolio',
    description: 'Personal portfolio built with React and Vite.',
    stargazers_count: 0,
    language: 'JavaScript',
    html_url: 'https://github.com/drashti8175/Portfolio',
  },
  {
    id: 12,
    name: 'bob-ai-hackathon-SyntaxX',
    description: 'Team SyntaxX prototype for predicting grid equipment risk and planning maintenance.',
    stargazers_count: 0,
    language: 'Python',
    html_url: 'https://github.com/24CS059Aemi/bob-ai-hackathon-SyntaxX',
  },
];

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(
      'https://api.github.com/users/drashti8175/repos?sort=updated&per_page=20'
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`GitHub API error: ${res.status} — ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const visibleRepos = data.filter(
            (repo) => !['Clinic-Management', 'SGP_PROJECT'].includes(repo.name)
          );
          setRepos(visibleRepos.length > 0 ? visibleRepos : FALLBACK);
        } else {
          setRepos(FALLBACK);
        }
      })
      .catch(() => {
        setRepos(FALLBACK);
        setError(null);
      })
      .finally(() => setLoading(false));
  }, [retry]);

  if (loading) return <Spinner />;

  if (error)
    return (
      <ErrorMessage
        message={error}
        onRetry={() => setRetry((r) => r + 1)}
      />
    );

  const filtered = repos.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <h2>
        My <span>Repositories</span>
      </h2>

      <input
        className="search-input"
        type="text"
        placeholder="Search repositories..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="projects-grid">
        {filtered.map((repo) => (
          <div className="project-card" key={repo.id}>
            <h3>{repo.name}</h3>

            {repo.description && <p>{repo.description}</p>}

            <div className="repo-meta">
              <span>⭐ {repo.stargazers_count}</span>

              {repo.language && (
                <span className="tag">{repo.language}</span>
              )}
            </div>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              View on GitHub →
            </a>
          </div>
        ))}

        {filtered.length === 0 && (
          <p style={{ color: 'var(--muted)' }}>
            No repositories match.
          </p>
        )}
      </div>
    </div>
  );
}