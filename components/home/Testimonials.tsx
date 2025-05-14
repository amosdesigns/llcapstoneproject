import React from 'react'

export default function Testimonials() {
  return (
    <div className="bg-amber-100 p-8">
      <h2 className="text-4xl text-green-800">Testimonials</h2>
      <section>
        <div className="flex flex-col gap-4">
          <div className="flex flex-row gap-4 ">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p>"The food was amazing! I loved the bruschetta."</p>
              <p>- John Doe</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p>"The food was amazing! I loved the bruschetta."</p>
              <p>- John Doe</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p>"Best burgers in town! Highly recommend."</p>
              <p>- Jane Smith</p>
            </div>
          </div>
          <div className="flex flex-row gap-4">
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p>"The Greek salad was so fresh and delicious!"</p>
              <p>- Sarah Johnson</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p>"A hidden gem in the city. Will definitely come back!"</p>
              <p>- Mike Brown</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-md">
              <p>"The food was amazing! I loved the bruschetta."</p>
              <p>- John Doe</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
