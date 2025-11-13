import { useEffect, useState } from 'react';
import api from '../lib/api';

export default function Remedies() {
  const [remedies, setRemedies] = useState<any[]>([]);
  const [daily, setDaily] = useState<any>(null);

  useEffect(()=>{
    (async()=>{
      const r = await api.get('/remedies');
      setRemedies(r.data.remedies);
      setDaily(r.data.remedyOfTheDay);
    })();
  },[]);

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="text-2xl font-serif text-green-800">Remedy of the Day</h1>
        <p className="mt-2 text-brown-800">{daily?.title}: {daily?.description}</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {remedies.map((r)=> (
          <div key={r.title} className="card p-6">
            <h3 className="text-lg font-semibold text-green-800">{r.title}</h3>
            <p className="mt-2 text-brown-700">{r.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
