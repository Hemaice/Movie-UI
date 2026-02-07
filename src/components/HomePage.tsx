import { Plus, Search } from 'lucide-react';

interface HomePageProps {
  onAddMovieClick: () => void;
  onFetchMovieClick: () => void;
}

const HomePage = ({ onAddMovieClick, onFetchMovieClick }: HomePageProps) => {
  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <button
        onClick={onAddMovieClick}
        className="group bg-white rounded-xl shadow-lg p-8 border border-slate-200 hover:shadow-2xl hover:border-blue-300 transition duration-300 text-left"
      >
        <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4 group-hover:bg-blue-200 transition">
          <Plus className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Add Movie</h3>
        <p className="text-slate-600 leading-relaxed">
          Add a new movie to your collection. Fill in the movie details including name, description, and release year.
        </p>
        <div className="mt-4 inline-block px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-lg group-hover:bg-blue-100 transition">
          Get Started →
        </div>
      </button>

      <button
        onClick={onFetchMovieClick}
        className="group bg-white rounded-xl shadow-lg p-8 border border-slate-200 hover:shadow-2xl hover:border-green-300 transition duration-300 text-left"
      >
        <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-lg mb-4 group-hover:bg-green-200 transition">
          <Search className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Get Movie by ID</h3>
        <p className="text-slate-600 leading-relaxed">
          Search and view movie details by ID. Find any movie in your collection with just a few clicks.
        </p>
        <div className="mt-4 inline-block px-4 py-2 bg-green-50 text-green-600 font-medium rounded-lg group-hover:bg-green-100 transition">
          Search →
        </div>
      </button>
    </div>
  );
};

export default HomePage;
