"use client";

import Image from "next/image";
import food_bg from "@/public/images/foodworlds_tempbg.jpg";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans dark:bg-black">
      <main>
        <Image
          src={food_bg}
          alt="food wourlds background"
          className="w-full h-full fixed -z-10 inset-0 scale-125 object-cover"
        />
        <h1 className="text-5xl font-bold text-white">housr wourlds</h1>
        <h2 className="text-2xl pt-20 text-white">
          Make your rent pay for you
        </h2>
      </main>
    </div>
  );
}
