"use client";

import MallGridPage from "@/components/MallGridPage";

// Booking stores data for the grid
const bookingData = [
  { 
    id: "1", 
    name: "PVR Cinemas", 
    category: "Movies", 
    floor: "3rd Floor", 
    image: "/booking/pvr.jpg" 
  },
];

export default function BookingPage() {
  return (
    <MallGridPage
      pageTitle="Booking"
      heroImage="/booking/booking-hero.jpg"
      stores={bookingData}
    />
  );
}
