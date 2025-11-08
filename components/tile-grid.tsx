"use client";
import { WrldItem } from "@/lib/definitions";
import { useEffect, useState } from "react";
import test_tiles from "@/lib/data/test-tiles.json";
import WrldTile from "@/components/wrld-tile";

type TileGridProps = {
  query: string;
  currentPage: number;
};

export default function TileGrid({ query, currentPage }: TileGridProps) {
  /*
    const wrlds = await fetchFilteredWrlds(query, currentPage);
    const tiles = parseJ
    */

  const [wrlds, setWrlds] = useState<WrldItem[]>([]);

  useEffect(() => {
    setWrlds(test_tiles);
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-center">
      {wrlds.map((item) => (
        <WrldTile key={item.id} item={item} />
      ))}
    </div>
  );
}
