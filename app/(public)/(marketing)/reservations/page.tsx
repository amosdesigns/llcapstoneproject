import BookingForm from '@/components/form/BookingForm';
import React from 'react'

export default function ReservationPage() {
  return (
    <div className="bg-cover bg-[url(/img/booking.jpg)] bg-no-repeat">
      <div className="bg-regal-green p-8">
        <h1 className="flex flex-col text-5xl">
          <span className=" text-yellow-300 font-semibold opacity-75">
            New York
          </span>
          <span className="text-white font-serif z-30 -mt-5 ml-5">
            Little Lemon
          </span>
        </h1>
        <h2 className="text-yellow-400 font-bold">Booking</h2>
      </div>
      <BookingForm />
    </div>
  );
}
