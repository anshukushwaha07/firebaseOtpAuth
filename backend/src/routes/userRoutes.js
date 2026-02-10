const express = require('express');
const verifyToken = require('../middleware/authMiddleware');

const router = express.Router();


router.get('/test', (req, res) => {
    res.json({ success: true, message: "Test route working" });
});
// GET /api/user/profile
// This route is PROTECTED. Only logged-in users can access it.
router.get('/profile', verifyToken, (req, res) => {
    // req.user is available here because of the middleware
    res.status(200).json({
        success: true,
        message: "You have accessed a protected route!",
        user: {
            uid: req.user.uid,
            phoneNumber: req.user.phone_number,
            issuer: req.user.iss
        }
    });
});

module.exports = router;