import React from 'react';
import Link from "next/link";
import Image  from "next/image";
import { NAVLIST } from '@/constants/navlist';
export default function Footer() {
  const dateYear = new Date().getFullYear();
  return (
    <div className="bg-regal-green text-white flex flex-row p-4">
      <FooterLogo />
      <div className="flex flex-row justify-between w-full">
        <FooterNav />
        <FooterSocial />
        <div>
          &copy; {dateYear} Little Lemon Restaurant of New York. All rights
          reserved.
        </div>
      </div>
    </div>
  );
}
const FooterLogo = () => { 
  return (
    <div>
      <Link href="/" className="flex items-center">
        <Image
          src="/img/logo-white.png"
          alt="Little Lemon Logo"
          width={50}
          height={50}
          className="mr-2"
        />
        <span className="sr-only">Little Lemon</span>
      </Link>
      <p className="text-sm text-gray-500">Restaurant</p>
    </div>
  )
}
const FooterNav = () => {
  return (
    <ul className="flex flex-col justify-between">
    {NAVLIST.map((item) => (
      <li key={item.id} className="">
        <Link
          href={item.url}
          className="text-white font-bold hover:text-yellow-300 hover:font-bold"
        >
          {item.title}
        </Link>
      </li>
    ))}
    </ul>
  )
}
const FooterSocial = () => {
  const socialLinks = [
    { name: "Facebook", url: "https://www.facebook.com" },
    { name: "Twitter", url: "https://www.twitter.com" },
    { name: "Instagram", url: "https://www.instagram.com" },
  ];
  return (
    <div className='flex flex-col justify-between'>
      {socialLinks.map((link) => (
        <Link key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">
          {link.name}
        </Link>
      ))}
    </div>
  )
}
