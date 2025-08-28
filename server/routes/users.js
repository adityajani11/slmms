const express = require('express');
const router = express.Router();
const userCtrl = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roles');

router.get('/users-list', protect, authorize('admin'), userCtrl.list_users);
router.get('/user-detail/:id', protect, authorize('admin'), userCtrl.get_user);
router.post('/user-create', protect, authorize('admin'), userCtrl.create_user);
router.put('/user-update/:id', protect, authorize('admin'), userCtrl.update_user);
router.delete('/user-delete/:id', protect, authorize('admin'), userCtrl.delete_user);

module.exports = router;
