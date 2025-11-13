import { useEffect, useState } from 'react';
import api from '../lib/api';

export default function FoodRecommend() {
  const [disease, setDisease] = useState('');
  const [foods, setFoods] = useState<any[]>([]);

  async function fetchFoods() {
    if (!disease) return setFoods([]);
    const res = await api.get(`/recommendations?disease=${encodeURIComponent(disease)}`);
    setFoods(res.data.foods || []);
  }

  useEffect(()=>{ /* noop */ },[]);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-serif text-green-800">Food Recommendations</h1>
      <div className="card p-4 flex flex-col sm:flex-row gap-3 items-center">
        <input className="flex-1 border border-beige-200 rounded-lg p-2" placeholder="Enter disease e.g., Diabetes, Hypertension, Cold" value={disease} onChange={(e)=>setDisease(e.target.value)} />
        <button className="btn-primary" onClick={fetchFoods}>Get Recommendations</button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((f)=> (
          <div key={f.name} className="card p-6">
            <h3 className="text-lg font-semibold text-green-800">{f.name}</h3>
            <p className="text-brown-700">{f.benefit}</p>
            <div className="mt-2 text-sm text-brown-700">Dosha: {f.dosha}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
