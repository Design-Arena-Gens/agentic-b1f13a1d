import { Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProfileSetup from './pages/ProfileSetup';
import Dashboard from './pages/Dashboard';
import Remedies from './pages/Remedies';
import Chatbot from './pages/Chatbot';
import FoodRecommend from './pages/FoodRecommend';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function RequireAuth({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container-page py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<RequireAuth><ProfileSetup /></RequireAuth>} />
          <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
          <Route path="/remedies" element={<Remedies />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/food" element={<FoodRecommend />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
