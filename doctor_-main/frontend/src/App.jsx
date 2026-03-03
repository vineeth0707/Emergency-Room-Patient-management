import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientHome from './pages/PatientHome';
import DoctorHome from './pages/DoctorHome';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/PHome" element={<PatientHome/>}/>
      <Route path="/DHome" element={<DoctorHome/>}/>
    </Routes>
  );
};

export default App;
