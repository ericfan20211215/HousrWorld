"use client";

import Image from "next/image";
import food_bg from "@/public/images/foodworlds_tempbg.jpg";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans dark:bg-black">
      <Image
        src={food_bg}
        alt="food wourlds background"
        className="w-full h-full fixed -z-10 inset-0 scale-125 object-cover"
      />
      {/*todo: switch background colour to housr green (tm)*/}
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center pt-32 px-32 bg-green-900 dark:bg-black">
        <div className="justify-baseline w-full">
          <h1 className="text-6xl font-bold text-white">housr wourlds</h1>
          <h2 className="text-2xl pt-20 text-white">
            Make your rent pay for you
          </h2>
        </div>
        <Link href="/dashboard" className="pt-70 justify-center">
          <div className="bg-white rounded-full px-30 py-4 text-green-950 text-2xl font-bold">
            Sign in
          </div>
        </Link>
      </main>
    </div>
  );
}
