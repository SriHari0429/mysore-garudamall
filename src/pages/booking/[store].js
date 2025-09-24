import { useRouter } from "next/router";
import StoreContent from "@/components/StoreContent";

// Booking stores with full details for StoreContent
const bookingData = [
  { 
    id: "1", 
    name: "PVR Cinemas", 
    title: "PVR Cinemas", 
    subtitle: "Latest movies and comfortable seating", 
    category: "Cinema", 
    floor: "3rd Floor", 
    image: "/booking/pvr.jpg", 
    timings: "10 AM - 11 PM", 
    parking: "Available", 
    buttonText: "Book Now"
  },
  { 
    id: "2", 
    name: "FunZone Bowling", 
    title: "FunZone Bowling", 
    subtitle: "Fun for friends & family", 
    category: "Entertainment", 
    floor: "2nd Floor", 
    image: "/booking/bowling.jpg", 
    timings: "12 PM - 12 AM", 
    parking: "Available", 
    buttonText: "Reserve Lane"
  },
  { 
    id: "3", 
    name: "VR Arena", 
    title: "VR Arena", 
    subtitle: "Immersive virtual reality games", 
    category: "Entertainment", 
    floor: "3rd Floor", 
    image: "/booking/vr.jpg", 
    timings: "11 AM - 10 PM", 
    parking: "Available", 
    buttonText: "Book Session"
  },
  { 
    id: "4", 
    name: "Snow World", 
    title: "Snow World", 
    subtitle: "Snow-themed adventure park", 
    category: "Adventure", 
    floor: "4th Floor", 
    image: "/booking/snowworld.jpg", 
    timings: "10 AM - 9 PM", 
    parking: "Available", 
    buttonText: "Reserve Slot"
  },
  { 
    id: "5", 
    name: "Escape Room", 
    title: "Escape Room", 
    subtitle: "Test your wits in challenging puzzles", 
    category: "Puzzle", 
    floor: "2nd Floor", 
    image: "/booking/escaperoom.jpg", 
    timings: "12 PM - 10 PM", 
    parking: "Available", 
    buttonText: "Book Experience"
  },
];

// Normalize names for URL matching
const normalizeName = (name) => name.toLowerCase().replace(/\s+/g, "-");

export default function BookingDetailPage() {
  const router = useRouter();
  const { store } = router.query;

  if (!store) return null;

  const bookingItem = bookingData.find((b) => normalizeName(b.name) === store);

  return <StoreContent store={bookingItem} />;
}
