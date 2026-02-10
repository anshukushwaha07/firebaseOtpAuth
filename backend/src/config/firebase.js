/**
 * @file firebase.js
 * @description Initializes Firebase Admin SDK to verify tokens server-side.
 */

const admin = require('firebase-admin');
const dotenv = require('dotenv');

dotenv.config();

// Initialize the app with a service account, granting admin privileges
// validation to ensure the server doesn't crash silently if creds are missing.
try {
    const serviceAccount = require('../../serviceAccountKey.json');

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });

    console.log("🔥 Firebase Admin Initialized Successfully");
} catch (error) {
    console.error("❌ Failed to initialize Firebase Admin. Check your serviceAccountKey.json path.");
    process.exit(1);
}

module.exports = admin;