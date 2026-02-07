import { useState } from 'react';
import { Film, Plus, Search, ArrowLeft } from 'lucide-react';
import HomePage from './components/HomePage';
import AddMovieForm from './components/AddMovieForm';
import GetMovieById from './components/GetMovieById';

type View = 'home' | 'add' | 'fetch';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');

  const handleBackToHome = () => {
    setCurrentView('home');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Film className="w-10 h-10 text-slate-700" />
            <h1 className="text-4xl font-bold text-slate-800">Movie Management</h1>
          </div>
          <p className="text-slate-600">Add and search for movies in your collection</p>
        </header>

        {currentView !== 'home' && (
          <button
            onClick={handleBackToHome}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-8 transition font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        )}

        {currentView === 'home' && (
          <HomePage
            onAddMovieClick={() => setCurrentView('add')}
            onFetchMovieClick={() => setCurrentView('fetch')}
          />
        )}

        {currentView === 'add' && (
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <Plus className="w-5 h-5 text-blue-600" />
              <h2 className="text-2xl font-semibold text-slate-800">Add Movie</h2>
            </div>
            <AddMovieForm />
          </div>
        )}

        {currentView === 'fetch' && (
          <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center gap-2 mb-6">
              <Search className="w-5 h-5 text-green-600" />
              <h2 className="text-2xl font-semibold text-slate-800">Get Movie by ID</h2>
            </div>
            <GetMovieById />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
