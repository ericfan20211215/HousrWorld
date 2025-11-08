import Image from "next/image";
import { WrldItem } from "@/lib/definitions";
type WrldTileProps = {
  item: WrldItem;
};

//todo:test

export default function WrldTile({ item }: WrldTileProps) {
  return (
    <div className="w-3xs flex flex-colh h-72" key={item.id}>
      {/*Square image on top */}
      <Image
        src={item.image_url}
        alt="Wrld tile image"
        className="object-fill mx-auto"
        fill
      />
      {/*Text info on the bottom */}
      <div className="px-2 py-4">
        <p className="text-xl font-bold">{item.title}</p>
        {/*todo: add redeem logic*/}
        <button>Redeem</button>
      </div>
    </div>
  );
}
