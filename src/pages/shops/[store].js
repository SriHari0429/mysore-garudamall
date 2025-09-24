import { useRouter } from "next/router";
import StoreContent from "@/components/StoreContent";

// Full shop data with extra fields for StoreContent
const shopsData = [
  { 
    id: "1", 
    name: "Style & Union", 
    title: "Style & Union", 
    subtitle: "Men & Women Apparels", 
    category: "Men & Women Apparels", 
    floor: "Lower Ground", 
    image: "/shop/logo/style-union-logo.jpg", // update with correct logo
    timings: "10 AM - 9 PM",
    parking: "Available" 
  },
  { 
    id: "2", 
    name: "MR DIY", 
    title: "MR DIY", 
    subtitle: "Home Décor & Living", 
    category: "Home Décor & Living", 
    floor: "Lower Ground", 
    image: "/shop/logo/mr-diy-logo.jpg", 
    timings: "10 AM - 9 PM", 
    parking: "Available" 
  },
  { 
    id: "3", 
    name: "V Mart", 
    title: "V Mart", 
    subtitle: "Fashion & Lifestyle", 
    category: "Fashion & Lifestyle", 
    floor: "Lower Ground", 
    image: "/shop/logo/v-mart-logo.jpg", 
    timings: "10 AM - 9 PM", 
    parking: "Available" 
  },
  { 
    id: "4", 
    name: "Decathlon", 
    title: "Decathlon", 
    subtitle: "Sports & Fitness Gear", 
    category: "Sports & Fitness Gear", 
    floor: "Upper Ground & First Floor", 
    image: "/shop/logo/decathlon-logo.jpg", 
    timings: "10 AM - 9 PM", 
    parking: "Available" 
  },
  { 
    id: "5", 
    name: "Spinny", 
    title: "Spinny Automobiles", 
    subtitle: "Automobiles", 
    category: "Automobiles", 
    floor: "Ground / Outdoor Area", // adjust if needed
    image: "/shop/logo/spinny-logo.jpg", 
    timings: "10 AM - 9 PM", 
    parking: "Available" 
  },
];

// Normalize names for URL matching
const normalizeName = (name) => name.toLowerCase().replace(/\s+/g, "-");

export default function StoreDetailPage() {
  const router = useRouter();
  const { store } = router.query;

  if (!store) return null;

  const storeData = shopsData.find((s) => normalizeName(s.name) === store);

  return <StoreContent store={storeData} />;
}
