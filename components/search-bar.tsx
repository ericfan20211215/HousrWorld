"use client";

import { Search } from "lucide-react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

export default function SearchBar() {
  const searchParams = useSearchParams();

  const pathname = usePathname();
  const { replace } = useRouter();

  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex items-center justify-between w-full pl-4 pr-2 py-1 border border-gray-400 rounded-full bg-white">
      <input
        id="wrld_search"
        name="wrld_search"
        className="w-full h-full py-2 mr-2"
        placeholder="Search for Wrlds"
        type="wrld_search"
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get("query")?.toString()}
      ></input>
      <button className="p-2 rounded-full text-white bg-housr-green-light cursor-pointer">
        <Search />
      </button>
    </div>
  );
}
