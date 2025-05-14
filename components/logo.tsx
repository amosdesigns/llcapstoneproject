import React from 'react'
import Link from "next/link";
import Image from "next/image";
export default function logo() {
  return (
    <div className='flex'>
      <Link href="/" className="flex items-center">
        <span className="mr-2">
        <Image
          src="/img/logo.png"
          alt="Little Lemon Logo"
          width={20}
          height={20}
          className="rounded-full"
        />
      </span>
      <span className="text-2xl font-serif text-gray-900">
        Little Lemon
        </span>
      </Link>
    </div>
  );
}
