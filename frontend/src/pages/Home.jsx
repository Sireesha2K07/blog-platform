import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    api.get('/posts')
      .then(res => {
        setPosts(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch posts'+(err.message || 'Unknown error'));
        setLoading(false);
      });
  }, []);
  if (loading) return <p style={{ textAlign: 'center', marginTop: '60px',fontSize: '18px' }}>Loading posts...</p>;
  if (error) return <p style={{ textAlign: 'center', marginTop: '60px', color: 'red' }}>{error}</p>;
  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
      <h2>All Blog Posts</h2>
      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <p style={{ fontSize: '18px', color: '#666' }}>No posts yet!</p>
          <Link to="/create-post"
            style={{ background: '#333', color: 'white', padding: '10px 20px', borderRadius: '4px', textDecoration: 'none' }}>
            Create First Post
          </Link>
        </div>
      ) : (
        posts.map(post => (
         <div key={post.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', marginBottom: '15px', background: 'white'}}>
          <h3 style={{margin: '0 0 8px 0'}}>{post.title}</h3>
          <p style={{ color: '#666',margin: '0 0 10px 0', fontSize: '14px' }}>
            By <strong>{post.username}</strong> • {new Date(post.created_at).toLocaleDateString()}</p>
          <p style={{color: '#333', marginBottom: '15px'}}>{post.content.substring(0, 150)}...</p>
          <Link to={`/post/${post.id}`} style={{ color: '#333', fontWeight: 'bold', textDecoration: 'none', border: '1px solid #333', padding: '6px 12px', borderRadius: '4px' }}>
            Read More →
          </Link>
        </div>
      ))
    )}
    </div>
  );
}