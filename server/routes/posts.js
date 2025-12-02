const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/postController');

router.get('/', controller.getPosts);
router.get('/category/:category', controller.getPostsByCategory);
router.post('/seed', controller.seedPosts);
router.post('/', auth, controller.createPost);
router.get('/:id', controller.getPost);
router.put('/:id', auth, controller.updatePost);
router.delete('/:id', auth, controller.deletePost);

module.exports = router;
