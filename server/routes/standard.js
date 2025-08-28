const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/standardController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.post('/standard-create', protect, authorize('admin'), ctrl.create_standard);
router.get('/standards-list', protect, ctrl.list_standards);
router.put('/standard-update/:id', protect, authorize('admin'), ctrl.update_standard);
router.delete('/standard-delete/:id', protect, authorize('admin'), ctrl.delete_standard);

module.exports = router;
