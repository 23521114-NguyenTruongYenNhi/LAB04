import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { Card } from '../components/Card';

export default function PostDetail() {
  const { postId } = useParams(); // Section 5.2: Dynamic Params [cite: 112, 572]
  const navigate = useNavigate();
  const { data, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="post-detail-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
      {data && (
        <Card title={`Article #${postId}`}>
          <h2>{data.title}</h2>
          <p className="article-body">{data.body}</p>
        </Card>
      )}
    </div>
  );
}