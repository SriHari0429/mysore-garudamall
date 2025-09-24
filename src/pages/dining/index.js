"use client";

import MallGridPage from "@/components/MallGridPage";

// Dining stores data for the grid
const diningData = [
  { 
    id: "1", 
    name: "KFC", 
    category: "Food & Beverages", 
    floor: "2nd Floor", 
    image: "/dining/kfc.jpg" 
  },
  
];

export default function DiningPage() {
  return (
    <MallGridPage
      pageTitle="Dining"
      heroImage="/dining/dining-hero.jpg"
      stores={diningData}
    />
  );
}
