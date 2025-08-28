const express = require('express');
const router = express.Router();
const mcqController = require('../controllers/mcqController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

// create MCQ - staff or admin
router.post('/mcq-create', protect, authorize('admin','staff'), mcqController.create_mcq);

// list MCQs - any authenticated
router.get('/mcq-list', protect, mcqController.list_mcq);

// update/delete - admin or creator (controller checks)
router.put('/mcq-update/:id', protect, authorize('admin','staff'), mcqController.update_mcq);
router.delete('/mcq-delete/:id', protect, authorize('admin','staff'), mcqController.delete_mcq);

module.exports = router;
