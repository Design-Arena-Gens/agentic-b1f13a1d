import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', password:'', age: '', gender:'' });
  const [error, setError] = useState('');

  const onChange = (e: any) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    try {
      await api.post('/auth/signup', {
        name: form.name,
        email: form.email,
        password: form.password,
        age: Number(form.age),
        gender: form.gender,
      });
      const res = await api.post('/auth/login', { email: form.email, password: form.password });
      localStorage.setItem('token', res.data.token);
      navigate('/profile');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  }

  return (
    <div className="max-w-md mx-auto card p-8">
      <h1 className="text-2xl font-serif text-green-800">Signup</h1>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        {error && <p className="text-red-600">{error}</p>}
        <div>
          <label className="block text-sm text-brown-700">Name</label>
          <input className="w-full border border-beige-200 rounded-lg p-2" name="name" value={form.name} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm text-brown-700">Email</label>
          <input className="w-full border border-beige-200 rounded-lg p-2" type="email" name="email" value={form.email} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm text-brown-700">Password</label>
          <input className="w-full border border-beige-200 rounded-lg p-2" type="password" name="password" value={form.password} onChange={onChange} required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-brown-700">Age</label>
            <input className="w-full border border-beige-200 rounded-lg p-2" name="age" value={form.age} onChange={onChange} required />
          </div>
          <div>
            <label className="block text-sm text-brown-700">Gender</label>
            <select className="w-full border border-beige-200 rounded-lg p-2" name="gender" value={form.gender} onChange={onChange} required>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <button className="btn-primary w-full" type="submit">Create account</button>
        <p className="text-sm text-brown-700">Have an account? <Link className="text-green-800 underline" to="/login">Login</Link></p>
      </form>
    </div>
  );
}
