import { useRouter } from "next/router";
import StoreContent from "@/components/StoreContent";

// Dining stores with full details for StoreContent
const diningData = [
  { 
    id: "1", 
    name: "Cafe Coffee Day", 
    title: "Cafe Coffee Day", 
    subtitle: "Fresh coffee and snacks", 
    category: "Cafe", 
    floor: "Ground Floor", 
    image: "/dining/cafe-coffee-day.jpg", 
    timings: "8 AM - 10 PM", 
    parking: "Available", 
    buttonText: "Reserve Table"
  },
  { 
    id: "2", 
    name: "Italian Bistro", 
    title: "Italian Bistro", 
    subtitle: "Authentic Italian cuisine", 
    category: "Restaurant", 
    floor: "1st Floor", 
    image: "/dining/italian-bistro.jpg", 
    timings: "12 PM - 11 PM", 
    parking: "Available", 
    buttonText: "Book a Table"
  },
  { 
    id: "3", 
    name: "Sushi Corner", 
    title: "Sushi Corner", 
    subtitle: "Fresh sushi & Japanese delights", 
    category: "Restaurant", 
    floor: "2nd Floor", 
    image: "/dining/sushi-corner.jpg", 
    timings: "12 PM - 10 PM", 
    parking: "Available", 
    buttonText: "Reserve Now"
  },
];

// Normalize names for URL matching
const normalizeName = (name) => name.toLowerCase().replace(/\s+/g, "-");

export default function DiningDetailPage() {
  const router = useRouter();
  const { store } = router.query;

  if (!store) return null;

  const diningItem = diningData.find((d) => normalizeName(d.name) === store);

  return <StoreContent store={diningItem} />;
}
