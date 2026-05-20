const pool=require('../config/database');
exports.getAllPosts=async (req, res) => {
  const result=await pool.query(
    'SELECT posts.*, users.username FROM posts JOIN users ON posts.user_id=users.id ORDER BY posts.created_at DESC'
  );
  res.json(result.rows);
};
exports.getPost=async (req, res) => {
  const result=await pool.query(
    'SELECT posts.*, users.username FROM posts JOIN users ON posts.user_id=users.id WHERE posts.id=$1',
    [req.params.id]
  );
  if (!result.rows[0]) return res.status(404).json({ error: 'Post not found' });
  res.json(result.rows[0]);
};
exports.createPost=async (req, res) => {
  const { title, content } = req.body;
  try{
    const result=await pool.query(
       'INSERT INTO posts (title, content, user_id) VALUES ($1,$2,$3) RETURNING *',
       [title, content, req.user.id]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create post' });
  }
};
exports.updatePost=async (req, res) => {
  const { title, content } = req.body;
  const post=await pool.query('SELECT * FROM posts WHERE id=$1', [req.params.id]);
  if (post.rows[0].user_id!== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  const result=await pool.query(
    'UPDATE posts SET title=$1, content=$2 WHERE id=$3 RETURNING *',
    [title, content, req.params.id]
  );
  res.json(result.rows[0]);
};
exports.deletePost=async (req, res) => {
  const post=await pool.query('SELECT * FROM posts WHERE id=$1', [req.params.id]);
  if (post.rows[0].user_id!== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  await pool.query('DELETE FROM posts WHERE id=$1', [req.params.id]);
  res.json({ message: 'Post deleted' });
};