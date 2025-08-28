const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/subjectController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.post('/subject-create', protect, authorize('admin','staff'), ctrl.create_subject);
router.get('/subjects-list', protect, ctrl.list_subjects);
router.put('/subject-update/:id', protect, authorize('admin','staff'), ctrl.update_subject);
router.delete('/subject-delete/:id', protect, authorize('admin'), ctrl.delete_subject);

module.exports = router;
