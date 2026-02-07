import { useState } from "react";
import { AlertCircle, Calendar, FileText, Film } from "lucide-react";
import { getMovieById, MovieResponse } from "../api/movieApi";

const GetMovieById = () => {
  const [movieId, setMovieId] = useState("");
  const [loading, setLoading] = useState(false);
  const [movie, setMovie] = useState<MovieResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFetch = async () => {
    if (!movieId) {
      setErrorMessage("Please enter a movie ID");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setMovie(null);

    try {
      const data = await getMovieById(Number(movieId));
      setMovie(data);
    } catch (error: any) {
      if (error.response?.status === 404) {
        setErrorMessage("Movie not found");
      } else {
        setErrorMessage("Failed to fetch movie");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="number"
          value={movieId}
          onChange={(e) => setMovieId(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg"
          placeholder="Enter movie ID"
        />
        <button
          onClick={handleFetch}
          disabled={loading}
          className="bg-green-600 text-white px-6 rounded-lg"
        >
          {loading ? "Loading..." : "Fetch"}
        </button>
      </div>

      {errorMessage && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-800 rounded-lg">
          <AlertCircle className="w-5 h-5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {movie && (
        <div className="border p-6 rounded-lg bg-slate-50 space-y-4">
          <div className="flex gap-3">
            <Film />
            <h3 className="text-lg font-semibold">{movie.name}</h3>
          </div>

          <div className="flex gap-3">
            <Calendar />
            <span>{movie.releaseYear}</span>
          </div>

          <div className="flex gap-3">
            <FileText />
            <span>{movie.description}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GetMovieById;
