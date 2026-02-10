const admin = require('../config/firebase');

const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    console.log("Authorization header:", authHeader);

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        console.log("No token provided");
        return res.status(401).json({
            success: false,
            message: 'Unauthorized: No token provided'
        });
    }

    const idToken = authHeader.split('Bearer ')[1];

    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        console.log("Token verified for UID:", decodedToken.uid);

        req.user = decodedToken;
        next();
    } catch (error) {
        console.error("Token Verification Error:", error.message);
        return res.status(403).json({
            success: false,
            message: 'Unauthorized: Invalid or expired token'
        });
    }
};

module.exports = verifyToken;
