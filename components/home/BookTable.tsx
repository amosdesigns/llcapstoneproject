import React from 'react'
import { Button } from "../ui/button";
import Link from 'next/link';
export default function BookTable() {
  return (
    <div className="p-8 container">
      <span className="flex flex-row gap-4 text-3xl text-green-800 font-serif items-center justify-center">
        To Book A Table -
        <Button asChild className=" bg-green-900 text-white">
          <Link href="/reservations">
            Join Us
          </Link>
        </Button>
      </span>
    </div>
  );
}
