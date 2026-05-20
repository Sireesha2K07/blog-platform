import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
export default function PostDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  useEffect(() => {
    api.get(`/posts/${id}`).then(res => setPost(res.data));
    api.get(`/posts/${id}/comments`).then(res => setComments(res.data));
  }, [id]);
  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    const res = await api.post(`/posts/${id}/comments`, { content: newComment });
    setComments([...comments, res.data]);
    setNewComment('');
  };
  const handleDeletePost = async () => {
    await api.delete(`/posts/${id}`);
    navigate('/');
  };
  const handleDeleteComment = async (commentId) => {
    await api.delete(`/posts/${id}/comments/${commentId}`);
    setComments(comments.filter(c => c.id !== commentId));
  };
  if (!post) return <p style={{ textAlign: 'center', marginTop: '40px' }}>Loading...</p>;
  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '20px' }}>
      <h2>{post.title}</h2>
      <p style={{ color: '#666' }}>By {post.username} • {new Date(post.created_at).toLocaleDateString()}</p>
      <p style={{ lineHeight: '1.8', marginBottom: '30px' }}>{post.content}</p>
      {token && user?.id === post.user_id && (
        <button onClick={handleDeletePost}
          style={{ background: 'red', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px', marginBottom: '30px' }}>
          Delete Post
        </button>
      )}
      <hr />
      <h3>Comments ({comments.length})</h3>
      {comments.map(c => (
        <div key={c.id} style={{ background: '#f5f5f5', padding: '10px', borderRadius: '6px', marginBottom: '10px' }}>
          <strong>{c.username}</strong>
          <p style={{ margin: '5px 0' }}>{c.content}</p>
          {token && user?.id === post.user_id && (
            <div style={{display: 'flex', gap: '10px', marginBottom: '30px'}}>
             <button onClick={() => navigate(`/posts/${post.id}/edit`)}
              style={{ background: '#333', border: 'none', color: 'white', padding: '8px 16px', cursor: 'pointer', fontSize: '12px' }}>
              Edit
            </button>
            <button onClick={handleDeleteComment}
                style={{ background: 'red', border: 'none', color: 'white', padding: '8px 16px', cursor: 'pointer', fontSize: '12px' }}>
              Delete
            </button>
            </div>)}
        </div>
      ))}
      {token ? (
        <div style={{ marginTop: '20px' }}>
          <textarea placeholder="Write a comment..." value={newComment}
            onChange={e => setNewComment(e.target.value)}
            rows={3}
            style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
          <button onClick={handleAddComment}
            style={{ padding: '8px 20px', background: '#333', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}>
            Add Comment
          </button>
        </div>
      ) : (
        <p>Please <a href="/login">login</a> to comment.</p>
      )}
    </div>
  );
}