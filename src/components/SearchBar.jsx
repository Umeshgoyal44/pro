import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    onSearch(text);
  };

  return (
    <form
      onSubmit={submit}
      className="flex items-center bg-white rounded-full shadow-md border border-gray-300 overflow-hidden transition-all"
    >
      {/* Input */}
      <div className="flex items-center flex-1 px-4">
        <span className="text-gray-500 text-xl mr-2">🔎</span>
        <input
          type="text"
          placeholder="Search memes..."
          className="w-full p-3 focus:outline-none text-gray-700"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      {/* Search button */}
      <button
        type="submit"
        className="bg-black text-white px-6 py-3 rounded-r-full hover:bg-gray-800 transition"
      >
        🔍
      </button>
    </form>
  );
}