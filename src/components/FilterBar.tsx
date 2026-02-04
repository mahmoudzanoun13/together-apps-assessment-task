"use client";

import { useQueryState, parseAsString } from "nuqs";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";

export default function FilterBar() {
  const [search, setSearch] = useQueryState(
    "q",
    parseAsString.withDefault("").withOptions({ shallow: false }),
  );
  const [category, setCategory] = useQueryState(
    "category",
    parseAsString.withDefault("all").withOptions({ shallow: false }),
  );

  const [inputValue, setInputValue] = useState(search);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearch(inputValue || null);
    }, 300);

    return () => clearTimeout(handler);
  }, [inputValue, setSearch]);

  // Update local state if the query param changes externally
  useEffect(() => {
    setInputValue(search);
  }, [search]);

  const categories = ["all", "security", "performance", "usage", "other"];

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 items-center justify-between bg-gray-50/50 p-4 rounded-xl border border-gray-100">
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search activities..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all whitespace-nowrap ${
              category === cat
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20 cursor-pointer"
                : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 cursor-pointer"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
