import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-beige-100 to-white p-8 sm:p-12 border border-beige-200 shadow-card">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-serif text-green-800 leading-tight">Discover Ancient Foods for Modern Health</h1>
            <p className="mt-4 text-brown-700 text-lg">Personalized Ayurvedic recommendations based on your body, lifestyle, and health goals.</p>
            <div className="mt-6 flex gap-4">
              <Link to="/signup" className="btn-primary">Get Started</Link>
              <Link to="/food" className="px-4 py-2 rounded-lg border border-beige-200 text-brown-900 hover:bg-beige-100">Explore Foods</Link>
            </div>
          </div>
          <div className="h-56 md:h-72 rounded-xl bg-[radial-gradient(circle_at_center,rgba(105,181,120,0.25),transparent_60%)] border border-beige-200" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif text-brown-900">Featured Foods</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {name:'Moong Dal', benefit:'Light, easy to digest, balances all doshas'},
            {name:'Ghee', benefit:'Supports digestion and brain health'},
            {name:'Tulsi Tea', benefit:'Reduces stress and improves immunity'},
          ].map((f)=> (
            <div key={f.name} className="card p-6">
              <h3 className="text-lg font-semibold text-green-800">{f.name}</h3>
              <p className="mt-2 text-brown-700">{f.benefit}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif text-brown-900">Remedy of the Day</h2>
        <div className="card p-6">
          <p className="text-brown-800">Warm water with lemon and a pinch of ginger upon waking supports digestion (Agni) and detoxification.</p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-serif text-brown-900">About Ayurveda</h2>
        <div className="card p-6">
          <p className="text-brown-800">Ayurveda is a 5000-year-old science of life that emphasizes balance among mind, body, and spirit. AnnapurnaAI brings this wisdom to your plate with simple, tailored food guidance.</p>
        </div>
      </section>
    </div>
  );
}
