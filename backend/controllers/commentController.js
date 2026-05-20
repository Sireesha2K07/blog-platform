const pool=require('../config/database');
exports.getComments=async (req, res) => {
  const result=await pool.query(
    'SELECT comments.*, users.username FROM comments JOIN users ON comments.user_id=users.id WHERE post_id=$1 ORDER BY created_at ASC',
    [req.params.id]
  );
  res.json(result.rows);
};
exports.addComment=async (req, res) => {
  const { content }=req.body;
  const result=await pool.query(
    'INSERT INTO comments (content, post_id, user_id) VALUES ($1,$2,$3) RETURNING *',
    [content, req.params.id, req.user.id]
  );
  res.status(201).json(result.rows[0]);
};
exports.deleteComment=async (req, res) => {
  const comment=await pool.query('SELECT * FROM comments WHERE id=$1', [req.params.id]);
  if (comment.rows[0].user_id!== req.user.id) return res.status(403).json({ error: 'Forbidden' });
  await pool.query('DELETE FROM comments WHERE id=$1', [req.params.id]);
  res.json({ message: 'Comment deleted' });
};