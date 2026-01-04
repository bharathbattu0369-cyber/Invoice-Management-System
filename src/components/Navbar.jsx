import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="nav-brand">InvoiceManager</Link>
                <div className="nav-links">
                    {user ? (
                        <>
                            <span>Welcome, {user.name}</span>
                            <button onClick={logout} className="btn btn-outline" style={{ padding: '0.25rem 0.75rem' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-outline">Login</Link>
                            <Link to="/signup" className="btn btn-primary">Sign Up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
