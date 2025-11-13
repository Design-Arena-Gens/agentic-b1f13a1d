import { FormEvent, useEffect, useState } from 'react';
import api from '../lib/api';

export default function ProfileSetup() {
  const [form, setForm] = useState({ height:'', weight:'', activityLevel:'Moderate', diseases:'' });
  const [message, setMessage] = useState('');

  useEffect(()=>{ setMessage(''); },[]);

  const onChange = (e: any) => setForm({ ...form, [e.target.name]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage('');
    await api.put('/profile', {
      height: Number(form.height),
      weight: Number(form.weight),
      activityLevel: form.activityLevel,
      diseases: form.diseases.split(',').map((d)=>d.trim()).filter(Boolean)
    });
    setMessage('Profile updated');
  }

  return (
    <div className="max-w-xl mx-auto card p-8">
      <h1 className="text-2xl font-serif text-green-800">Complete your profile</h1>
      <form className="mt-6 space-y-4" onSubmit={onSubmit}>
        {message && <p className="text-green-800">{message}</p>}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-brown-700">Height (cm)</label>
            <input className="w-full border border-beige-200 rounded-lg p-2" name="height" value={form.height} onChange={onChange} required />
          </div>
          <div>
            <label className="block text-sm text-brown-700">Weight (kg)</label>
            <input className="w-full border border-beige-200 rounded-lg p-2" name="weight" value={form.weight} onChange={onChange} required />
          </div>
        </div>
        <div>
          <label className="block text-sm text-brown-700">Activity Level</label>
          <select className="w-full border border-beige-200 rounded-lg p-2" name="activityLevel" value={form.activityLevel} onChange={onChange}>
            <option>Sedentary</option>
            <option>Light</option>
            <option>Moderate</option>
            <option>Active</option>
          </select>
        </div>
        <div>
          <label className="block text-sm text-brown-700">Diseases (comma separated)</label>
          <input className="w-full border border-beige-200 rounded-lg p-2" name="diseases" value={form.diseases} onChange={onChange} placeholder="e.g., Diabetes, Hypertension" />
        </div>
        <button className="btn-primary" type="submit">Save</button>
      </form>
    </div>
  );
}
