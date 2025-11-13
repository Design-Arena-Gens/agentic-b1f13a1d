import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  function logout() {
    localStorage.removeItem('token');
    navigate('/');
  }

  return (
    <nav className="border-b border-beige-200 bg-beige-50/80 backdrop-blur sticky top-0 z-40">
      <div className="container-page flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-full bg-green-600 inline-block" />
          <span className="font-serif text-xl text-green-800">AnnapurnaAI</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link className={`nav-link ${location.pathname==='/'?'text-green-800 font-semibold':''}`} to="/">Home</Link>
          <Link className={`nav-link ${location.pathname.startsWith('/dashboard')?'text-green-800 font-semibold':''}`} to="/dashboard">Dashboard</Link>
          <Link className={`nav-link ${location.pathname.startsWith('/remedies')?'text-green-800 font-semibold':''}`} to="/remedies">Remedies</Link>
          <Link className={`nav-link ${location.pathname.startsWith('/chatbot')?'text-green-800 font-semibold':''}`} to="/chatbot">Chatbot</Link>
          {!token ? (
            <Link className="btn-primary" to="/login">Login</Link>
          ) : (
            <button onClick={logout} className="btn-primary">Logout</button>
          )}
        </div>
      </div>
    </nav>
  );
}
