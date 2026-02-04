import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Patients from './pages/patients/Patients';
import Appointments from './pages/appointments/Appointments';
import MedicalRecords from './pages/medical-records/MedicalRecords';
import Notifications from './pages/notifications/Notifications';
import Results from './pages/medical/Results';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import Availability from './pages/availability/Availability';
import NewPrescription from './pages/medical/NewPrescription';
import CreateMedicalRecord from './pages/medical/CreateMedicalRecord';
import Chatbot from './pages/chatbot/Chatbot';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/availability" element={<Availability />} />
              <Route path="/chatbot" element={<Chatbot />} />
              <Route path="/medical-records" element={<MedicalRecords />} />
              <Route path="/medical-records/new" element={<CreateMedicalRecord />} />
              <Route path="/prescriptions" element={<NewPrescription />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/results" element={<Results />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

