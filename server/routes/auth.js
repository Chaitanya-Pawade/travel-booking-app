import express from 'express';

import { registerUser, authUser , getUserProfile , updateUserProfile } from '../controllers/authController.js';
import { protect , admin } from '../middleware/auth.js';
const router = express.Router();

// Middleware to protect routes
router.post('/register', registerUser);
router.post('/login', authUser);
router
  .route('/profile')
  .get(protect, getUserProfile)          // Protect the route
  .put(protect, updateUserProfile);
        // Protect the route

  router.get('/admin', protect, admin, (req, res) => {
    res.send('Admin content');
  });

export default router;