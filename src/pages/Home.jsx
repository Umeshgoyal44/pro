import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setMemes(data.data.memes));
  }, []);

  const handleSearch = (text) => {
    const searchText = text.toLowerCase();

    if (!searchText.trim()) {
      setFiltered([]);
      setSearched(true);
      return;
    }

    const results = memes.filter((meme) =>
      meme.name.toLowerCase().includes(searchText)
    );

    setFiltered(results);
    setSearched(true);
  };

  return (
    <div
      className={`min-h-screen flex flex-col items-center px-4 transition-all duration-500 ${
        searched ? "pt-10" : "justify-center"
      }`}
    >
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-6">Meme Search</h1>

      {/* Search Bar */}
      <div className="w-full max-w-xl">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Result Count */}
      {searched && (
        <p className="text-center mt-4 text-gray-700">
          Found {filtered.length} memes
        </p>
      )}

      {/* Results */}
      {searched && filtered.length > 0 && (
        <div className="grid gap-6 mt-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((meme) => (
            <div
              key={meme.id}
              className="bg-white p-4 rounded-lg shadow hover:scale-105 transition"
            >
              <img
                src={meme.url}
                alt={meme.name}
                className="h-40 w-full object-cover rounded"
              />
              <h2 className="mt-3 font-semibold text-center">
                {meme.name}
              </h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
