const express = require('express');
const router = express.Router({mergeParams: true});
const auth = require('../middleware/auth');
const { getComments, addComment, deleteComment } = require('../controllers/commentController');
router.get('/:id', getComments);
router.post('/:id', auth, addComment);
router.delete('/:id', auth, deleteComment);
module.exports = router;