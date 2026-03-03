import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        gender: '',
        password: '',
        age: '',
        phonenumber: '',
        address: '',
        role: '', // 'doctor' or 'patient'
        specialization: '', // only required if role === 'doctor'
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            console.log("Sending registration request to:", "http://localhost:3000/api/register");
            console.log("Request payload:", formData);
            
            const res = await fetch("http://localhost:3000/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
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
                alert("✅ Registered successfully!");
                console.log(data);
                // Redirect to login page after successful registration
                navigate("/login");
            } else {
                alert(`❌ ${data.error}`);
            }
        } catch (err) {
            alert("❌ Server error: " + err.message);
            console.error(err);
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
                maxWidth: '500px',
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
                        Create your account to get started
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Common Fields */}
                    {["name", "email", "password", "age", "phonenumber", "address"].map((field) => (
                        <div key={field} style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#333',
                                fontSize: '14px',
                                fontWeight: '500'
                            }}>
                                {field.charAt(0).toUpperCase() + field.slice(1)}
                            </label>
                            <input
                                type={field === "password" ? "password" : field === "age" ? "number" : "text"}
                                name={field}
                                value={formData[field]}
                                onChange={handleChange}
                                required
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
                                placeholder={`Enter your ${field}`}
                            />
                        </div>
                    ))}

                    {/* Gender */}
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#333',
                            fontSize: '14px',
                            fontWeight: '500'
                        }}>
                            Gender
                        </label>
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            required
                            style={{
                                width: '100%',
                                padding: '15px',
                                borderRadius: '12px',
                                border: '2px solid #e1e5e9',
                                fontSize: '16px',
                                transition: 'all 0.3s ease',
                                boxSizing: 'border-box',
                                backgroundColor: '#f8f9fa',
                                cursor: 'pointer'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = '#667eea';
                                e.target.style.backgroundColor = '#fff';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = '#e1e5e9';
                                e.target.style.backgroundColor = '#f8f9fa';
                            }}
                        >
                            <option value="">Select gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                        </select>
                    </div>

                    {/* Role: Doctor or Patient */}
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '8px',
                            color: '#333',
                            fontSize: '14px',
                            fontWeight: '500'
                        }}>
                            Role
                        </label>
                        <select
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                            required
                            style={{
                                width: '100%',
                                padding: '15px',
                                borderRadius: '12px',
                                border: '2px solid #e1e5e9',
                                fontSize: '16px',
                                transition: 'all 0.3s ease',
                                boxSizing: 'border-box',
                                backgroundColor: '#f8f9fa',
                                cursor: 'pointer'
                            }}
                            onFocus={(e) => {
                                e.target.style.borderColor = '#667eea';
                                e.target.style.backgroundColor = '#fff';
                            }}
                            onBlur={(e) => {
                                e.target.style.borderColor = '#e1e5e9';
                                e.target.style.backgroundColor = '#f8f9fa';
                            }}
                        >
                            <option value="">Select role</option>
                            <option value="doctor">Doctor</option>
                            <option value="patient">Patient</option>
                        </select>
                    </div>

                    {/* Specialization: Only if doctor */}
                    {formData.role === "doctor" && (
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                color: '#333',
                                fontSize: '14px',
                                fontWeight: '500'
                            }}>
                                Specialization
                            </label>
                            <select
                                name="specialization"
                                value={formData.specialization}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '15px',
                                    borderRadius: '12px',
                                    border: '2px solid #e1e5e9',
                                    fontSize: '16px',
                                    transition: 'all 0.3s ease',
                                    boxSizing: 'border-box',
                                    backgroundColor: '#f8f9fa',
                                    cursor: 'pointer'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#667eea';
                                    e.target.style.backgroundColor = '#fff';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e1e5e9';
                                    e.target.style.backgroundColor = '#f8f9fa';
                                }}
                            >
                                <option value="">Select Specialization</option>
                                <option value="Cardiologist">Cardiologist</option>
                                <option value="Dermatologist">Dermatologist</option>
                                <option value="Endocrinologist">Endocrinologist</option>
                                <option value="Gastroenterologist">Gastroenterologist</option>
                                <option value="General Physician">General Physician</option>
                                <option value="Gynecologist">Gynecologist</option>
                                <option value="Neurologist">Neurologist</option>
                                <option value="Oncologist">Oncologist</option>
                                <option value="Orthopedic Surgeon">Orthopedic Surgeon</option>
                                <option value="Pediatrician">Pediatrician</option>
                                <option value="Psychiatrist">Psychiatrist</option>
                                <option value="Pulmonologist">Pulmonologist</option>
                                <option value="Urologist">Urologist</option>
                                <option value="Ophthalmologist">Ophthalmologist</option>
                                <option value="ENT Specialist">ENT Specialist</option>
                                <option value="Dentist">Dentist</option>
                            </select>
                        </div>
                    )}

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
                        Create Account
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
                        Already have an account?
                    </p>
                    <button 
                        type="button"
                        onClick={() => navigate("/login")}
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
                        Sign In
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Register;
