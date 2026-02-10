import React, { useState, useEffect } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../config/firebase.config";

const PhoneLogin = () => {
    const [phone, setPhone] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState("INPUT_PHONE");
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false); // <--- Add this for better UX

    /**
     * Initialize Recaptcha on Mount
     * Doing this in useEffect avoids "duplicate widget" errors in React StrictMode
     */
    useEffect(() => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                size: "invisible",
                callback: () => console.log("Recaptcha Verified"),
                "expired-callback": () => setError("Recaptcha expired, please try again.")
            });
        }

        // Cleanup on unmount
        return () => {
            if (window.recaptchaVerifier) {
                window.recaptchaVerifier.clear();
                window.recaptchaVerifier = null;
            }
        };
    }, []);

    /**
     * The Missing Link: Actually calling this function
     */
    const verifyWithBackend = async (user) => {
        try {
            // 1. Get the JWT Token
            const token = await user.getIdToken();
            console.log("Token generated:", token.slice(0, 10) + "...");

            // 2. Send to Backend
            const response = await fetch('http://localhost:5003/api/user/profile', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            const data = await response.json();

            if (response.ok) {
                console.log("✅ Backend Verified:", data);
                alert(`Login Complete! Backend says: ${data.message}`);
            } else {
                throw new Error(data.message || "Backend verification failed");
            }
        } catch (err) {
            console.error("Backend Error:", err);
            setError("Login successful, but Backend verification failed.");
        }
    };

    const handleSendOtp = async () => {
        setError("");
        if (!phone) return setError("Please enter a valid phone number.");

        setLoading(true);
        try {
            const appVerifier = window.recaptchaVerifier;
            const result = await signInWithPhoneNumber(auth, phone, appVerifier);
            setConfirmationResult(result);
            setStep("INPUT_OTP");
        } catch (err) {
            console.error(err);
            setError("Error sending OTP: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        setError("");
        if (!otp) return setError("Please enter the OTP.");

        setLoading(true);
        try {
            // 1. Firebase Client Verification
            const result = await confirmationResult.confirm(otp);
            const user = result.user;
            console.log("User Signed In (Frontend):", user.uid);

            // 2. --- CRITICAL FIX --- Call the backend now!
            await verifyWithBackend(user);

        } catch (err) {
            console.error(err);
            setError("Invalid OTP or Server Error.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center", fontFamily: "Arial" }}>
            <h2>Firebase Phone Auth</h2>

            {error && <p style={{ color: "red", background: "#fee", padding: "10px" }}>{error}</p>}

            {step === "INPUT_PHONE" && (
                <div>
                    <input
                        type="tel"
                        placeholder="+1 555 555 5555"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        style={{ padding: "12px", width: "80%", marginBottom: "15px" }}
                    />
                    <br />
                    <button
                        onClick={handleSendOtp}
                        disabled={loading}
                        style={{ padding: "10px 20px", cursor: loading ? "not-allowed" : "pointer" }}
                    >
                        {loading ? "Sending..." : "Send OTP"}
                    </button>
                </div>
            )}

            {step === "INPUT_OTP" && (
                <div>
                    <input
                        type="text"
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        style={{ padding: "12px", width: "80%", marginBottom: "15px" }}
                    />
                    <br />
                    <button
                        onClick={handleVerifyOtp}
                        disabled={loading}
                        style={{ padding: "10px 20px", cursor: loading ? "not-allowed" : "pointer" }}
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                </div>
            )}

            <div id="recaptcha-container"></div>
        </div>
    );
};

export default PhoneLogin;