import React, { useState } from 'react';

const specializations = [
  "Cardiologist", "Dermatologist", "Endocrinologist", "Gastroenterologist",
  "General Physician", "Gynecologist", "Neurologist", "Oncologist",
  "Orthopedic Surgeon", "Pediatrician", "Psychiatrist", "Pulmonologist",
  "Urologist", "Ophthalmologist", "ENT Specialist", "Dentist"
];

const PatientHome = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    severity: '',
    adharNumber: '',
    specialization: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok) {
        alert("Patient registered!");
        setFormData({ name: '', description: '', severity: '', adharNumber: '', specialization: '' });
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (error) {
      alert("Server error");
      console.error(error);
    }
  };

  return (
    <div style={{ 
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      {/* Header */}
      <header style={{ 
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        padding: '20px 40px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{ 
            fontSize: '28px', 
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            🏥 MediCare
          </div>
          <nav style={{ display: 'flex', gap: '30px' }}>
            <a href="#home" style={{ 
              textDecoration: 'none', 
              color: '#333',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#667eea'}
            onMouseLeave={(e) => e.target.style.color = '#333'}>
              Home
            </a>
            <a href="#about" style={{ 
              textDecoration: 'none', 
              color: '#333',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#667eea'}
            onMouseLeave={(e) => e.target.style.color = '#333'}>
              About
            </a>
            <a href="#register" style={{ 
              textDecoration: 'none', 
              color: '#333',
              fontWeight: '500',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = '#667eea'}
            onMouseLeave={(e) => e.target.style.color = '#333'}>
              Register
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" style={{ 
        display: 'flex', 
        padding: '80px 40px',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        minHeight: '60vh'
      }}>
        <div style={{ flex: 1, paddingRight: '40px' }}>
          <h1 style={{ 
            fontSize: '48px', 
            color: 'white',
            fontWeight: '700',
            margin: '0 0 20px 0',
            lineHeight: '1.2'
          }}>
            Welcome to MediCare Hospital
          </h1>
          <p style={{ 
            fontSize: '20px', 
            color: 'rgba(255, 255, 255, 0.9)',
            marginTop: '20px',
            lineHeight: '1.6'
          }}>
            MediCare provides top-class care with expert doctors from 15+ specializations.
            Our facilities are modern, staff is friendly, and we are committed to your health and well-being.
          </p>
          <div style={{
            marginTop: '30px',
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '15px 25px',
              borderRadius: '15px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              🏥 15+ Specializations
            </div>
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '15px 25px',
              borderRadius: '15px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              👨‍⚕️ Expert Doctors
            </div>
            <div style={{
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '15px 25px',
              borderRadius: '15px',
              color: 'white',
              fontSize: '16px',
              fontWeight: '600'
            }}>
              💊 Modern Facilities
            </div>
          </div>
        </div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <img 
            src="https://img.freepik.com/premium-vector/hospital-building-with-ambulance-healthcare-medical-service_1308-48047.jpg" 
            alt="Hospital" 
            style={{ 
              maxWidth: '100%', 
              height: 'auto', 
              borderRadius: '20px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)'
            }} 
          />
        </div>
      </section>

      {/* Register Form */}
      <section id="register" style={{ 
        padding: '80px 40px',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ 
          maxWidth: '800px', 
          margin: '0 auto',
          background: 'white',
          borderRadius: '25px',
          padding: '50px',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ 
              fontSize: '36px', 
              marginBottom: '15px', 
              color: '#333',
              fontWeight: '700'
            }}>
              Patient Registration Form
            </h2>
            <p style={{
              color: '#666',
              fontSize: '18px',
              margin: 0
            }}>
              Please fill out the form below to register as a patient
            </p>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '25px',
              marginBottom: '30px'
            }}>
              {['name', 'description', 'severity', 'adharNumber'].map((field) => (
                <div key={field} style={{ 
                  gridColumn: field === 'description' ? '1 / -1' : 'auto'
                }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '10px', 
                    color: '#333',
                    fontSize: '16px',
                    fontWeight: '600'
                  }}>
                    {field === 'adharNumber' ? 'Aadhar Number' : field.charAt(0).toUpperCase() + field.slice(1)}
                  </label>
                  {field === 'description' ? (
                    <textarea
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      required
                      rows="4"
                      style={{ 
                        width: '100%', 
                        padding: '15px', 
                        borderRadius: '15px', 
                        border: '2px solid #e1e5e9',
                        fontSize: '16px',
                        transition: 'all 0.3s ease',
                        boxSizing: 'border-box',
                        backgroundColor: '#f8f9fa',
                        resize: 'vertical'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = '#667eea';
                        e.target.style.backgroundColor = '#fff';
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = '#e1e5e9';
                        e.target.style.backgroundColor = '#f8f9fa';
                      }}
                      placeholder={`Enter your ${field === 'adharNumber' ? 'Aadhar Number' : field}`}
                    />
                  ) : (
                    <input
                      type={field === 'severity' ? 'number' : 'text'}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      required
                      style={{ 
                        width: '100%', 
                        padding: '15px', 
                        borderRadius: '15px', 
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
                      placeholder={`Enter your ${field === 'adharNumber' ? 'Aadhar Number' : field}`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Specialization */}
            <div style={{ marginBottom: '30px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '10px', 
                color: '#333',
                fontSize: '16px',
                fontWeight: '600'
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
                  borderRadius: '15px', 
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
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>

            <button 
              type="submit" 
              style={{ 
                width: '100%', 
                padding: '18px', 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white', 
                border: 'none', 
                borderRadius: '15px', 
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 35px rgba(102, 126, 234, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
              }}
            >
              Register Patient
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default PatientHome;
