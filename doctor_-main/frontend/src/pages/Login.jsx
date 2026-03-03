import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log("Sending login request to:", "http://localhost:3000/api/login");
            console.log("Request payload:", formData);
            
            const res = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            console.log("Response status:", res.status);
            console.log("Response headers:", res.headers);

            // Check if response is JSON
            const contentType = res.headers.get('content-type');
            console.log("Content-Type:", contentType);
            
            if (!contentType || !contentType.includes('application/json')) {
                // Log the actual response text for debugging
                const responseText = await res.text();
                console.log("Non-JSON response received:", responseText);
                throw new Error('Server returned non-JSON response: ' + responseText.substring(0, 100));
            }

            const data = await res.json();
            console.log("Parsed JSON response:", data);
            
            if (res.ok) {
                alert("✅ Login successful!");
                console.log("Token:", data.token);
                // Store token in localStorage
                localStorage.setItem("token", data.token);
                
                // Redirect based on user role
                if (data.user.role === "doctor") {
                    navigate("/DHome");
                } else if (data.user.role === "patient") {
                    navigate("/PHome");
                }
            } else {
                alert(`❌ ${data.error}`);
            }
        } catch (error) {
            console.error('Login error:', error);
            alert("❌ Server error: " + error.message);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
            padding: '20px'
        }}>
            <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderRadius: '20px',
                padding: '40px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                width: '100%',
                maxWidth: '400px',
                border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
                <div style={{
                    textAlign: 'center',
                    marginBottom: '30px'
                }}>
                    <h1 style={{
                        color: '#333',
                        fontSize: '28px',
                        fontWeight: '600',
                        margin: '0 0 10px 0',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        🏥 MediCare
                    </h1>
                    <p style={{
                        color: '#666',
                        fontSize: '16px',
                        margin: '0'
                    }}>
                        Welcome back! Please sign in to your account.
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#333',
                            fontSize: '14px',
                            fontWeight: '500'
                        }}>
                            Email Address
                        </label>
                        <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '15px',
                                borderRadius: '12px',
                                border: '2px solid #e1e5e9',
                                fontSize: '16px',
                                transition: 'all 0.3s ease',
                                boxSizing: 'border-box',
                                backgroundColor: '#f8f9fa'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = '#667eea';
                                e.target.style.backgroundColor = '#fff';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = '#e1e5e9';
                                e.target.style.backgroundColor = '#f8f9fa';
                            }}
                            placeholder="Enter your email"
                        />
                    </div>

                    <div style={{ marginBottom: '25px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#333',
                            fontSize: '14px',
                            fontWeight: '500'
                        }}>
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            required
                            value={formData.password}
                            onChange={handleChange}
                            style={{
                                width: '100%',
                                padding: '15px',
                                borderRadius: '12px',
                                border: '2px solid #e1e5e9',
                                fontSize: '16px',
                                transition: 'all 0.3s ease',
                                boxSizing: 'border-box',
                                backgroundColor: '#f8f9fa'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = '#667eea';
                                e.target.style.backgroundColor = '#fff';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = '#e1e5e9';
                                e.target.style.backgroundColor = '#f8f9fa';
                            }}
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            padding: '15px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '12px',
                            fontSize: '16px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            marginBottom: '15px',
                            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                        }}
                    >
                        Sign In
                    </button>
                </form>

                <div style={{
                    textAlign: 'center',
                    padding: '20px 0',
                    borderTop: '1px solid #e1e5e9'
                }}>
                    <p style={{
                        color: '#666',
                        fontSize: '14px',
                        margin: '0 0 15px 0'
                    }}>
                        Don't have an account?
                    </p>
                    <button 
                        type="button"
                        onClick={() => navigate("/register")}
                        style={{
                            padding: '12px 30px',
                            background: 'transparent',
                            color: '#667eea',
                            border: '2px solid #667eea',
                            borderRadius: '10px',
                            fontSize: '14px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#667eea';
                            e.target.style.color = 'white';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                            e.target.style.color = '#667eea';
                        }}
                    >
                        Create Account
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
