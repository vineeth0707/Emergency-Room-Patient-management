import React, { useEffect, useState } from 'react';

const DoctorHome = () => {
  const [doctor, setDoctor] = useState(null);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctorAndPatients = async () => {
      setLoading(true);
      setError(null);
      try {
        // Get token from localStorage (adjust if you use a different storage)
        const token = localStorage.getItem('token');
        if (!token) {
          setError('Not authenticated');
          setLoading(false);
          return;
        }
        // Fetch doctor profile
        const doctorRes = await fetch('http://localhost:3000/api/doctor', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!doctorRes.ok) throw new Error('Failed to fetch doctor profile');
        const doctorData = await doctorRes.json();
        setDoctor(doctorData);

        // Fetch patients by specialization
        const spec = doctorData.specialization;
        const patientsRes = await fetch(`http://localhost:3000/api/patients/specialization/${encodeURIComponent(spec)}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!patientsRes.ok) throw new Error('Failed to fetch patients');
        const patientsData = await patientsRes.json();
        setPatients(patientsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctorAndPatients();
  }, []);

  if (loading) return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '4px solid #e1e5e9',
          borderTop: '4px solid #667eea',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          margin: '0 auto 20px'
        }}></div>
        <p style={{ color: '#666', fontSize: '16px', margin: 0 }}>Loading your dashboard...</p>
      </div>
    </div>
  );

  if (error) return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
      }}>
        <p style={{ color: '#e74c3c', fontSize: '16px', margin: 0 }}>Error: {error}</p>
      </div>
    </div>
  );

  if (!doctor) return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
      }}>
        <p style={{ color: '#666', fontSize: '16px', margin: 0 }}>No doctor profile found.</p>
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      padding: '20px'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '30px',
        marginBottom: '30px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap'
        }}>
          <div>
            <h1 style={{
              color: '#333',
              fontSize: '32px',
              fontWeight: '700',
              margin: '0 0 10px 0',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              🏥 MediCare Dashboard
            </h1>
            <p style={{
              color: '#666',
              fontSize: '16px',
              margin: 0
            }}>
              Welcome back, Dr. {doctor.name}
            </p>
          </div>
          <div style={{
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            padding: '15px 25px',
            borderRadius: '15px',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            {doctor.specialization}
          </div>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '30px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Doctor Profile Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h2 style={{
            color: '#333',
            fontSize: '24px',
            fontWeight: '600',
            margin: '0 0 25px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            👨‍⚕️ Doctor Profile
          </h2>
          
          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Name:</span>
              <span style={{ color: '#333', fontWeight: '600' }}>{doctor.name}</span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Email:</span>
              <span style={{ color: '#333', fontWeight: '600' }}>{doctor.email}</span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Specialization:</span>
              <span style={{ 
                color: '#667eea', 
                fontWeight: '600',
                background: 'rgba(102, 126, 234, 0.1)',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '14px'
              }}>
                {doctor.specialization}
              </span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Gender:</span>
              <span style={{ color: '#333', fontWeight: '600' }}>{doctor.gender}</span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Age:</span>
              <span style={{ color: '#333', fontWeight: '600' }}>{doctor.age}</span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Phone:</span>
              <span style={{ color: '#333', fontWeight: '600' }}>{doctor.phonenumber}</span>
            </div>
            
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '12px 0'
            }}>
              <span style={{ color: '#666', fontWeight: '500' }}>Address:</span>
              <span style={{ color: '#333', fontWeight: '600', textAlign: 'right', maxWidth: '200px' }}>
                {doctor.address}
              </span>
            </div>
          </div>
        </div>

        {/* Patients Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '20px',
          padding: '30px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <h2 style={{
            color: '#333',
            fontSize: '24px',
            fontWeight: '600',
            margin: '0 0 25px 0',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            👥 Patients ({doctor.specialization})
            <span style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              padding: '4px 12px',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: '500'
            }}>
              {patients.length}
            </span>
          </h2>
          
          {patients.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 20px',
              color: '#666'
            }}>
              <div style={{
                fontSize: '48px',
                marginBottom: '15px'
              }}>
                🏥
              </div>
              <p style={{
                fontSize: '16px',
                margin: 0
              }}>
                No patients found for your specialization.
              </p>
            </div>
          ) : (
            <div style={{
              maxHeight: '500px',
              overflowY: 'auto',
              borderRadius: '15px',
              border: '1px solid #f0f0f0'
            }}>
              {patients.map((patient, index) => (
                <div key={patient._id} style={{
                  padding: '20px',
                  borderBottom: index < patients.length - 1 ? '1px solid #f0f0f0' : 'none',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#f8f9fa';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '10px'
                  }}>
                    <h3 style={{
                      color: '#333',
                      fontSize: '18px',
                      fontWeight: '600',
                      margin: 0
                    }}>
                      {patient.name}
                    </h3>
                    <span style={{
                      background: patient.severity >= 7 ? '#e74c3c' : patient.severity >= 4 ? '#f39c12' : '#27ae60',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      Severity: {patient.severity}
                    </span>
                  </div>
                  
                  <p style={{
                    color: '#666',
                    fontSize: '14px',
                    margin: '0 0 10px 0',
                    lineHeight: '1.5'
                  }}>
                    {patient.description}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '12px',
                    color: '#999'
                  }}>
                    <span>Aadhaar: {patient.adharNumber}</span>
                    <span style={{
                      background: 'rgba(102, 126, 234, 0.1)',
                      color: '#667eea',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      fontWeight: '500'
                    }}>
                      {patient.specialization}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default DoctorHome;