import { useState, FormEvent } from "react";
import { CheckCircle, AlertCircle } from "lucide-react";
import { addMovie, MovieResponse } from "../api/movieApi";

interface FormData {
  movieName: string;
  description: string;
  releaseYear: string;
}

const AddMovieForm = () => {
  const [formData, setFormData] = useState<FormData>({
    movieName: "",
    description: "",
    releaseYear: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const data: MovieResponse = await addMovie({
        name: formData.movieName.trim(), // ✅ backend field
        description: formData.description.trim(),
        releaseYear: Number(formData.releaseYear),
      });

      setSuccessMessage(`Movie added successfully! ID: ${data.id}`);
      setFormData({
        movieName: "",
        description: "",
        releaseYear: "",
      });
    } catch (error: any) {
      if (error.response) {
        setErrorMessage(
          error.response.data?.message ||
            error.response.data?.error ||
            "Failed to add movie"
        );
      } else {
        setErrorMessage("Server not reachable");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Movie Name */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Movie Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          required
          value={formData.movieName}
          onChange={(e) =>
            setFormData({ ...formData, movieName: e.target.value })
          }
          className="w-full px-4 py-2 border border-slate-300 rounded-lg"
          placeholder="Enter movie name"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full px-4 py-2 border border-slate-300 rounded-lg"
          placeholder="Enter movie description"
        />
      </div>

      {/* Release Year */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Release Year <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          required
          min={1800}
          max={2100}
          value={formData.releaseYear}
          onChange={(e) =>
            setFormData({ ...formData, releaseYear: e.target.value })
          }
          className="w-full px-4 py-2 border border-slate-300 rounded-lg"
          placeholder="e.g., 2024"
        />
      </div>

      {/* Success */}
      {successMessage && (
        <div className="flex items-center gap-2 p-3 bg-green-50 text-green-800 rounded-lg">
          <CheckCircle className="w-5 h-5" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Error */}
      {errorMessage && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-800 rounded-lg">
          <AlertCircle className="w-5 h-5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded-lg"
      >
        {loading ? "Adding..." : "Add Movie"}
      </button>
    </form>
  );
};

export default AddMovieForm;
