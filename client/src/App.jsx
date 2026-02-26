import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login/login';
import Dashboard from './pages/dashboard/dahsboard';
import CharacterDetail from './pages/characterDetails/characterDetails';
import Landing from './pages/landing/landing';
import NotFound from './pages/notFound/notFound';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/landing" replace />} />
      <Route path='/landing' element={<Landing/>}/>
      <Route path="/login" element={<Login />} />


      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      }/>
      <Route path="/character/:id" element={
        <ProtectedRoute>
          <CharacterDetail />
        </ProtectedRoute>
      }/>
      
      <Route path="*" element={<NotFound/>}/>
    </Routes>
  );
}