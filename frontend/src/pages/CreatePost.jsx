import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
export default function CreatePost() {
  const [title,setTitle] = useState('');
  const [content,setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async () => {
    if (!title || !content.trim) {
      setError('Title and content are required');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/posts',{title,content});
      navigate(`/post/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create post');
      setLoading(false);
    }
  };
  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '20px' }}>
      <h2>Create New Post</h2>
      {error && (
        <p style={{ color: 'red',background: '#ffe0e0',padding: '10px',borderRadius: '4px' }}>
            {error}
            </p>
    )}
    <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Title</label>
        <input 
          placeholder="Enter post title..." 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          style={{ width: '100%', padding: '10px',fontsize: '16px', borderRadius: '4px', border: '1px solid #ccc',boxSizing: 'border-box' }} 
        />
        </div>
        <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px',fontWeight:'bold' }}>Content</label>
        <textarea
          placeholder="Write your post content..." 
          value={content} 
          onChange={e => setContent(e.target.value)} 
          style={{ width: '100%', padding: '10px',fontsize: '14px', borderRadius: '4px', border: '1px solid #ccc',boxSizing: 'border-box' }} 
          rows="10"
        />
        </div>
        <button onClick={handleSubmit} disabled={loading}
          style={{ 
            padding: '12px 30px',
            background: loading ? '#999' : '#333',
            color: 'white',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            borderRadius: '4px',   
            fontSize: '16px',
          }}>
            {loading ? 'Creating...' : 'PublishPost'}
          </button>
    </div>
  );
}