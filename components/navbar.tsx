import React from 'react'
import { NAVLIST } from "@/constants/navlist";
export default function navbar() {
  return (
    <nav className='flex'>
      <ul className='flex flex-row justify-between w-full'>
        {NAVLIST.map((item) => (
          <li key={item.id} className="mr-4">
            <a
              href={item.url}
              className="text-gray-700 hover:text-yellow-300 font-bold"
            >
              {item.title}
            </a>
          </li>
        ))}
    </ul>
    </nav>
  )
}
