import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import InvoiceForm from './pages/InvoiceForm';

const PrivateRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  return user ? <Outlet /> : <Navigate to="/login" />;
};

const PublicRoutes = () => {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  return user ? <Navigate to="/" /> : <Outlet />;
};

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<PublicRoutes />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

        <Route element={<PrivateRoutes />}>
          <Route path="/" element={<Home />} />
          <Route path="/create-invoice" element={<InvoiceForm />} />
          <Route path="/edit-invoice/:id" element={<InvoiceForm />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
