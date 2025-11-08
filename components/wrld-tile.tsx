import Image from "next/image";
import { WrldItem } from "@/lib/definitions";
import WrldButton from "./wrld-button";

type WrldTileProps = {
  item: WrldItem;
};

export default function WrldTile({ item }: WrldTileProps) {
  return (
    <div
      className="w-52 aspect-square rounded-2xl overflow-hidden relative"
      key={item.id}
    >
      {/*Square image on top */}
      <div className="w-full h-full relative">
        <Image
          src={item.image_url}
          alt="Wrld tile image"
          className="object-cover"
          fill
        />
      </div>

      {/*Text info on the bottom */}
      <div className="absolute inset-0 justify-end px-4 py-2 flex flex-col gap-2 text-white bg-linear-to-b from-transparent to-black/90">
        <p className="text-xl">{item.title}</p>
        {/*todo: add redeem logic*/}
        <WrldButton text="Redeem" className="px-4 py-2 w-30" />
      </div>
    </div>
  );
}

/*
    Old design (not Vasalam)

<div
      className="w-3xs flex flex-col h-72 bg-white rounded-2xl overflow-hidden"
      key={item.id}
    >
      <div className="relative w-full h-7/12 overflow-hidden shadow-lg ">
        <Image
          src={item.image_url}
          alt="Wrld tile image"
          className="object-fill mx-auto"
          fill
        />
      </div>

      <div className="px-2 py-4 flex flex-col gap-4">
        <p className="text-xl font-bold">{item.title}</p>
        <WrldButton text="Redeem" className="px-5 py-2 w-35" />
      </div>
    </div> */
