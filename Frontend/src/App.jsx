import { Routes, Route, Link, NavLink, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Home from './pages/Home';
import Classes from './pages/Classes';
import Auth from './pages/Auth';
import MyBookings from './pages/MyBookings';
import Notes from './pages/Notes';
import Feedback from './pages/Feedback';
import About from './pages/About';
import Dashboard from './pages/Dashboard';

function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const out = () => {
    logout();
    nav('/');
  };
  return (
    <header className="nav">
      <Link to="/" className="brand">LearnWithPriya</Link>
      {[['/', 'Home'], ['/classes', 'Classes'], ['/notes', 'Notes'], ['/feedback', 'Feedback'], ['/about', 'About']].map(([to, label]) => (
        <NavLink key={to} to={to} end>{label}</NavLink>
      ))}
      {user?.role === 'student' && <NavLink to="/my-bookings">My Bookings</NavLink>}
      {user?.role === 'admin' && <NavLink to="/dashboard">Dashboard</NavLink>}
      {user ? <button className="pill" onClick={out}>Logout</button> : <Link to="/login" className="pill">Login</Link>}
    </header>
  );
}

function Guard({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading...</p>;
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />
        <Route path="/my-bookings" element={<Guard role="student"><MyBookings /></Guard>} />
        <Route path="/dashboard" element={<Guard role="admin"><Dashboard /></Guard>} />
      </Routes>
    </>
  );
}
