const express = require('express');
const router = express.Router();
const paperController = require('../controllers/paperController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

// staff or admin create papers
router.post('/paper-create', protect, authorize('admin','staff'), paperController.create_paper);

// list papers
router.get('/paper-list', protect, paperController.list_papers);

// get single paper
router.get('/paper-detail/:id', protect, paperController.get_paper);

module.exports = router;
