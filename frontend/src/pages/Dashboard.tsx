import { useEffect, useState } from 'react';
import api from '../lib/api';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState<any[]>([]);
  const [today, setToday] = useState({ waterIntake: '', calories: '', sleepHours: '', weight: '' });

  async function fetchStats() {
    const res = await api.get('/daily');
    setStats(res.data || []);
  }

  useEffect(()=>{ fetchStats(); },[]);

  async function addToday() {
    await api.post('/daily', {
      waterIntake: Number(today.waterIntake),
      calories: Number(today.calories),
      sleepHours: Number(today.sleepHours),
      weight: Number(today.weight)
    });
    setToday({ waterIntake:'', calories:'', sleepHours:'', weight:'' });
    fetchStats();
  }

  const latest = stats[stats.length-1] || { waterIntake:0, calories:0, sleepHours:0, weight:0 };
  const healthScore = Math.max(0, Math.min(100, (
    (latest.sleepHours>=7?30:15) +
    (latest.waterIntake>=2?30:10) +
    (latest.calories>0?20:10) +
    (latest.weight>0?20:10)
  )));

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-4 gap-4">
        <div className="card p-4">
          <p className="text-brown-700">Health Score</p>
          <p className="text-3xl text-green-800 font-serif">{healthScore}</p>
        </div>
        <div className="card p-4">
          <p className="text-brown-700">Water Intake (L)</p>
          <p className="text-3xl text-green-800 font-serif">{latest.waterIntake || 0}</p>
        </div>
        <div className="card p-4">
          <p className="text-brown-700">Calories</p>
          <p className="text-3xl text-green-800 font-serif">{latest.calories || 0}</p>
        </div>
        <div className="card p-4">
          <p className="text-brown-700">Sleep (hrs)</p>
          <p className="text-3xl text-green-800 font-serif">{latest.sleepHours || 0}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-4">
          <p className="font-semibold text-brown-900 mb-2">Weight Trend</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" hide />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#3E8E41" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card p-4">
          <p className="font-semibold text-brown-900 mb-2">Calorie Trend</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" hide />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="calories" stroke="#69B578" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card p-6">
        <p className="font-semibold text-brown-900 mb-4">Add Today's Stats</p>
        <div className="grid md:grid-cols-4 gap-4">
          <input placeholder="Water (L)" className="border border-beige-200 rounded-lg p-2" value={today.waterIntake} onChange={(e)=>setToday({...today, waterIntake:e.target.value})} />
          <input placeholder="Calories" className="border border-beige-200 rounded-lg p-2" value={today.calories} onChange={(e)=>setToday({...today, calories:e.target.value})} />
          <input placeholder="Sleep (hrs)" className="border border-beige-200 rounded-lg p-2" value={today.sleepHours} onChange={(e)=>setToday({...today, sleepHours:e.target.value})} />
          <input placeholder="Weight (kg)" className="border border-beige-200 rounded-lg p-2" value={today.weight} onChange={(e)=>setToday({...today, weight:e.target.value})} />
        </div>
        <button className="btn-primary mt-4" onClick={addToday}>Add Today's Stats</button>
      </div>
    </div>
  );
}
