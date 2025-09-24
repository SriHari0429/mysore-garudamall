import MallGridPage from "@/components/MallGridPage";

const shopsData = [
  { 
    id: "1", 
    name: "Style & Union", 
    category: "Men & Women Apparels", 
    floor: "Lower Ground", 
    image: "/Logo/style-union-logo.png" 
  },
  { 
    id: "2", 
    name: "MR. DIY", 
    category: "Home Décor & Living", 
    floor: "Lower Ground", 
    image: "/Logo/mr-diy-logo.png" 
  },
  { 
    id: "3", 
    name: "V Mart", 
    category: "Fashion & Lifestyle", 
    floor: "Lower Ground", 
    image: "/Logo/vmart-logo.png" 
  },
  { 
    id: "4", 
    name: "Decathlon", 
    category: "Sports & Fitness Gear", 
    floor: "Upper Ground & First Floor", 
    image: "/Logo/decathlon-logo.png" 
  },
  { 
    id: "5", 
    name: "Spinny", 
    category: "Automobiles", 
    floor: "Ground Floor", 
    image: "/Logo/spinny-logo.png" 
  }
];



export default function ShopsPage() {
  return (
    <MallGridPage
      pageTitle="Shops"
      heroImage="/shop/shopimage.jpg"
      stores={shopsData}
      categoryOptions={["Fashion", "Electronics", "Food", "Luxury"]}
    />
  );
}
