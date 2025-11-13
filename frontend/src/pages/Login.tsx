import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    }
  }

  return (
    <div className="max-w-md mx-auto card p-8">
      <h1 className="text-2xl font-serif text-green-800">Login</h1>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        {error && <p className="text-red-600">{error}</p>}
        <div>
          <label className="block text-sm text-brown-700">Email</label>
          <input className="w-full border border-beige-200 rounded-lg p-2" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        </div>
        <div>
          <label className="block text-sm text-brown-700">Password</label>
          <input className="w-full border border-beige-200 rounded-lg p-2" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        </div>
        <button className="btn-primary w-full" type="submit">Login</button>
        <p className="text-sm text-brown-700">No account? <Link className="text-green-800 underline" to="/signup">Signup</Link></p>
      </form>
    </div>
  );
}
