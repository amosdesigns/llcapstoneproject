import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex flex-row  text-white p-10 gap-8 from-regal-green to-green-950 bg-gradient-to-r">
      <div className="flex flex-col space-around">
        <h1 className="flex flex-col text-5xl">
          <span className=" text-yellow-300 font-semibold opacity-75">
            New York
          </span>
          <span className="text-white font-serif z-30 -mt-5 ml-5">
            Little Lemon
          </span>
        </h1>
        <p>
          Nestled in the heart of bustling New York, Little Lemon is where
          modern flair meets cozy nostalgia. Our diverse, artisanal menu,
          featuring delectable bruschettas, succulent burgers, and refreshing
          Greek salads, is a testament to our belief that food is an art.
        </p>
      </div>
      <div className="flex flex-col">
        <Image
          src="/img/logo-white.png"
          alt="little lemon logo"
          width={150}
          height={300}
          className=""
        />
        <Button variant={"ghost"} asChild>
          <Link href="/reservations" className="mt-4">
            Book a Table
          </Link>
        </Button>
      </div>
    </div>
  );
}
