"use client";

import SearchBar from "@/components/search-bar";
import WrldTile from "@/components/wrld-tile";
import test_tiles from "@/lib/data/test-tiles.json";
import { WrldItem } from "@/lib/definitions";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [wrlds, setWrlds] = useState<WrldItem[]>([]);

  useEffect(() => {
    setWrlds(test_tiles);
  }, []);
  return (
    <>
      <div className="min-h-screen w-full flex flex-col justify-center items-center bg-black pt-20">
        {/* Search bar and filter buttons*/}
        <div className="w-xl mb-6">
          <SearchBar />
        </div>
        <p className="text-white text-2xl font-bold mb-20">
          Welcome to housr worlds
        </p>
        {/* Your credits information*/}
        {/* Deals tiles list populated from database (switch between food/clothing?)*/}

        {/* map partners json to tile components*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-center">
          {wrlds.map((item) => (
            <WrldTile key={item.id} item={item} />
          ))}
        </div>

        {/*Footer with sponsorships and links*/}
      </div>
    </>
  );
}
