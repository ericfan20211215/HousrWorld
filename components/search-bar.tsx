import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="flex items-center justify-between w-full pl-4 pr-2 py-1 border border-gray-400 rounded-full bg-white">
      <input
        id="wrld_search"
        name="wrld_search"
        className="w-full h-full py-2"
        placeholder="Search for Wrlds"
        type="wrld_search"
        required
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      ></input>
      <button className="p-2 rounded-full text-white bg-housr-green-light cursor-pointer">
        <Search />
      </button>
    </div>
  );
}
