'use client';

export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-white font-bold text-xl">Portfolio</span>
        <div className="flex gap-6">
          {['skills', 'projects', 'contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="text-slate-400 hover:text-white capitalize transition-colors text-sm font-medium"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}