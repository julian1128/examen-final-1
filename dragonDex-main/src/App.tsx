import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import DragonDetail from './pages/DragonDetail';
import Favorites from './pages/Favorites';

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-800 font-sans">

      <nav className="bg-white border-b border-neutral-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2 font-black text-xl text-neutral-900 tracking-tight">
            <i className="fas fa-dragon text-red-500 text-2xl"></i>
            <span>Dragon<span className="text-red-500">Dex</span></span>
          </Link>

          <div className="flex items-center gap-6">
            <Link 
              to="/" 
              className="text-sm font-semibold text-neutral-600 hover:text-red-500 transition-colors flex items-center gap-1.5"
            >
              <i className="fas fa-th-large"></i> Catálogo
            </Link>
            <Link 
              to="/favorites" 
              className="text-sm font-semibold text-neutral-600 hover:text-red-500 transition-colors flex items-center gap-1.5"
            >
              <i className="fas fa-heart text-red-500"></i> Mis Favoritos
            </Link>
          </div>

        </div>
      </nav>

      <main className="max-w-6xl mx-auto py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dragon/:name" element={<DragonDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;