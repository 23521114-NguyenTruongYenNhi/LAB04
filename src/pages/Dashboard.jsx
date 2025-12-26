import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Link } from 'react-router-dom';
import { MouseTracker } from '../components/MouseTracker';
import { Card } from '../components/Card';

export default function Dashboard() {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts'); // Section 7.2
  const [count, setCount] = useLocalStorage('visit-count', 0); // Section 7.2 [cite: 151, 163]

  return (
    <div className="dash-layout">
      <header className="dash-nav">
        <h1>Dashboard</h1>
        <MouseTracker />
      </header>

      <main className="dash-content">
        <aside className="sidebar">
          <Card title="Engagement Stats">
            <p>Button Clicks: <strong>{count}</strong></p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
          </Card>
        </aside>

        <section className="feed">
          {loading && <p>Fetching posts...</p>}
          {error && <p className="error">Error: {error.message}</p>}
          {data && data.slice(0, 10).map(post => (
            <div key={post.id} className="post-summary">
              <h3>{post.title}</h3>
              <Link to={`post/${post.id}`}>Read Post →</Link> {/* Section 5.2 [cite: 113] */}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}