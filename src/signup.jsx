import React, { useState, useEffect } from "react";
import './signup.css';
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { assets } from './assets/assets'
import axios from "axios";

const Signup = () => {
    const [email, setEmail] = useState("");
    const [uname, setUname] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [nameError, setNameError] = useState("");
    const navigate = useNavigate();
    const nameRegex = /^[A-Za-z\s'-]+$/;

    const handleNameChange = (e) => {
    const value = e.target.value;
    setUname(value);

    if (value === "") {
        setNameError("Name is required");
    } 
    else if (!nameRegex.test(value)) {
        setNameError("Name cannot contain numbers or special characters");
    } 
    else {
        setNameError("");
    }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error("❌ Passwords do not match", {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
            return;
        }

        if (password.length < 6) {
            toast.error("❌ Password must be at least 6 characters", {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
            return;
        }

        setLoading(true);
        try {
            const res = await axios.post("http://localhost:5000/signup", {
                uname,
                email,
                password
            });
            if (res.data.success) {
                toast.success('🎉 Account created successfully! Redirecting...', {
                    position: "top-center",
                    autoClose: 2000,
                    theme: "colored",
                });

                setTimeout(() => {
                    navigate('/login');
                }, 2000);
            } else {
                toast.error(`❌ ${res.data.message || 'Registration failed'}`, {
                    position: "top-center",
                    autoClose: 3000,
                    theme: "colored",
                });
            }
        } catch (err) {
            let errorMessage = 'Failed to connect to server';
            if (err.response) {
                errorMessage = err.response.data.message || 'Registration failed';
            }
            
            toast.error(`❌ ${errorMessage}`, {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
            
            console.error('Signup error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="signup-page">
            <ToastContainer position="top-center" theme="colored" />
            <div className="signup-container">
                <div className="signup-left">
                    <div className="brand">
                        <div className="logo">IELTS</div>
                        <h1>IELTS Mock Test</h1>
                        <img src={assets.visual} alt="signup-visual" className="visual"/>
                    </div>
                </div>

                <div className="signup-right">
                    <form className="signup-form" onSubmit={handleSubmit}>
                        <h2>Create Your Account</h2>
                        
                        <div className="input-group">
                            <input 
                                type="text"
                                value={uname}
                                onChange={handleNameChange}
                                required
                                disabled={loading}
                                placeholder="Full Name"
                            />
                            {nameError && <span className="error-text">{nameError}</span>}
                        </div>

                        <div className="input-group">
                            <input 
                                type="email"
                                value={email}
                                onChange={(e)=> setEmail(e.target.value)}
                                required
                                disabled={loading}
                                placeholder="Email Address"
                            />
                        </div>

                        <div className="input-group">
                            <input 
                                type="password"
                                value={password}
                                onChange={(e)=> setPassword(e.target.value)}
                                required
                                disabled={loading}
                                placeholder="Password"
                                minLength="6"
                            />
                        </div>

                        <div className="input-group">
                            <input 
                                type="password"
                                value={confirmPassword}
                                onChange={(e)=> setConfirmPassword(e.target.value)}
                                required
                                disabled={loading}
                                placeholder="Confirm Password"
                            />
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Creating Account..." : "Sign Up"}
                        </button>

                        <div className="links">
                            <Link to="/login">Already have an account? Login</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Signup;