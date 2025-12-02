import React, { useState, useEffect } from "react";
import './login.css';
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {assets} from './assets/assets'
import axios from "axios";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [currentTagline, setCurrentTagline] = useState(0);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:5000/login", {
                email,
                password
            });
            if (res.data.success) {
                toast.success('🎉 Login successful! Redirecting...', {
                    position: "top-center",
                    autoClose: 2000,
                    theme: "colored",
                });
                
                sessionStorage.setItem("token", res.data.access_token);

                setTimeout(() => {
                     navigate('/landingpage');
                }, 2000);
            } else {
                toast.error(`❌ ${res.data.message || 'Invalid credentials'}`, {
                    position: "top-center",
                    autoClose: 3000,
                    theme: "colored",
                });
            }
        } catch (err) {
            let errorMessage = 'Failed to connect to server';
            if (err.response) {
                errorMessage = err.response.data.message || 'Login failed';
            }
            
            toast.error(`❌ ${errorMessage}`, {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
            });
            
            console.error('Login error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <ToastContainer position="top-center" theme="colored" />
            
            <div className="login-container">
                <div className="login-left">
                    <div className="brand">
                        <div className="logo">IELTS</div>
                        <h1>IELTS Mock Test</h1>
                        <img src= {assets.visual} alt="login-visual" className="visual"/>
                    </div>
                </div>

                <div className="login-right">
                    <form className="login-form" onSubmit={handleSubmit}>
                        <h2>Welcome Back</h2>
                        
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
                            />
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? "Logging in..." : "Sign In"}
                        </button>

                        <div className="links">
                            <Link to="/">Create account</Link>
                            <Link to="/forgot-password">Forgot Password?</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;