import React from 'react'
import Image from 'next/image';
export default function Specials() {
  return (
    <div className="flex flex-col bg-gray-100 text-gray-800 p-10 gap-4">
      <h2 className="text-4xl font-bold text-green-800">Specials</h2>
      <p>Check out our special offers!</p>
      <section className="flex flex-col gap-4 justify-center items-center">
        <div className="flex flex-row gap-4">
          <div className="flex flex-col bg-gray-200 p-4 rounded-lg">
            <Image
              src="/img/image4.jpeg"
              alt="Special 1"
              width={300}
              height={200}
              className="rounded-lg"
            />
            <h3>Special 1</h3>
            <p>Description of special 1</p>
          </div>
          <div className="flex flex-col bg-gray-200 p-4 rounded-lg">
            <Image
              src="/img/image10.jpeg"
              alt="Special 2"
              width={300}
              height={200}
              className="rounded-lg"
            />
            <h3>Special 2</h3>
            <p>Description of special 2</p>
          </div>
          <div className="flex flex-col bg-gray-200 p-4 rounded-lg">
            <Image
              src="/img/image6.jpeg"
              alt="Special 3"
              width={300}
              height={200}
              className="rounded-lg"
            />
            <h3>Special 3</h3>
            <p>Description of special 3</p>
          </div>
        </div>
      </section>
    </div>
  );
}
