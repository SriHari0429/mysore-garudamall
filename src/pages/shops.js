import { useState } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  Pagination,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  InputAdornment,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

export default function ShopPage() {
  const stores = [
    { id: "1", name: "Zara", category: "Fashion", floor: "1st Floor", image: "/shop/logo/zara-logo.jpg" },
    { id: "2", name: "H&M", category: "Fashion", floor: "2nd Floor", image: "/shop/logo/h&m-logo.jpg" },
    { id: "3", name: "Apple Store", category: "Electronics", floor: "Ground Floor", image: "/shop/logo/apple-logo.jpg" },
    { id: "4", name: "Starbucks", category: "Food", floor: "3rd Floor", image: "/shop/logo/starbucks-logo.jpg" },
    { id: "5", name: "Nike", category: "Fashion", floor: "1st Floor", image: "/shop/store5.jpg" },
    { id: "6", name: "Adidas", category: "Fashion", floor: "2nd Floor", image: "/shop/store6.jpg" },
    { id: "7", name: "Samsung", category: "Electronics", floor: "1st Floor", image: "/shop/store7.jpg" },
    { id: "8", name: "Sony", category: "Electronics", floor: "2nd Floor", image: "/shop/store8.jpg" },
    { id: "9", name: "Pizza Hut", category: "Food", floor: "3rd Floor", image: "/shop/store9.jpg" },
    { id: "10", name: "KFC", category: "Food", floor: "3rd Floor", image: "/shop/store10.jpg" },
    { id: "11", name: "Levi’s", category: "Fashion", floor: "2nd Floor", image: "/shop/store11.jpg" },
    { id: "12", name: "Rolex", category: "Luxury", floor: "1st Floor", image: "/shop/store12.jpg" },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [selectedLetter, setSelectedLetter] = useState("All");
  const storesPerPage = 10;
  const [visibleCount, setVisibleCount] = useState(8); // show 8 initially

  const alphabet = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

  // Filtering
  const filteredStores = stores.filter((store) => {
    const matchesCategory = category === "All" || store.category === category;
    const matchesSearch = store.name.toLowerCase().includes(search.toLowerCase());
    const matchesLetter = selectedLetter === "All" || store.name[0].toUpperCase() === selectedLetter;
    return matchesCategory && matchesSearch && matchesLetter;
  });

  // Pagination
  const totalPages = Math.ceil(filteredStores.length / storesPerPage);
  const startIndex = (page - 1) * storesPerPage;
  const currentStores = filteredStores.slice(startIndex, startIndex + storesPerPage);

  return (
    <Box sx={{ fontFamily: "Roboto, sans-serif" }}>
      {/* Hero Section */}
      <Box
        sx={{
          width: "100%",
          height: "100vh",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          textAlign: "center",
          pt: "70px",
        }}
      >
        <Box
          component="img"
          src="/shop/shopimage.jpg"
          alt="Shop Image"
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: -1,
          }}
        />
        <Box sx={{ maxWidth: "800px", px: 2 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: "bold",
              mb: 2,
              textTransform: "uppercase",
              letterSpacing: 2,
              textShadow: "2px 2px 10px rgba(0,0,0,0.7)",
              fontSize: { xs: "2rem", md: "3.5rem" },
            }}
          >
            SALEM ALTA MODA
          </Typography>
          <Typography
            variant="h6"
            sx={{
              mb: 4,
              textShadow: "1px 1px 6px rgba(0,0,0,0.6)",
              fontSize: { xs: "1rem", md: "1.25rem" },
            }}
          >
            Salem Alta Moda provides imported luxurious fabrics used by global fashion houses...
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              const section = document.getElementById("shops-section");
              if (section) {
                section.scrollIntoView({ behavior: "smooth" });
              }
            }}
            sx={{
              color: "#fff",
              borderColor: "#fff",
              px: 4,
              py: 1.5,
              fontSize: "1rem",
              fontWeight: "bold",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.2)",
                borderColor: "#fff",
              },
            }}
          >
            Discover More
          </Button>
        </Box>
      </Box>

      {/* Search + Filter */}
      <Box id="shops-section" sx={{ display: "flex", justifyContent: "center", mt: 8, px: 2 }}>
        <Box sx={{ width: "100%", maxWidth: "1200px", display: "flex", gap: 3 }}>
         {/* Alphabet Filter */}
<Box
  sx={{
    display: "flex",
    flexDirection: "column",
    gap: 1,
    alignItems: "center",
    position: "sticky",
    top: 100,
    minWidth: "40px",
  }}
>
  {alphabet.map((letter) => (
    <Button
      key={letter}
      onClick={() => {
        setSelectedLetter(letter);
        setVisibleCount(8); // reset stores when filtering alphabet
      }}
      sx={{
        minWidth: "32px",
        width: "32px",
        height: "32px",
        fontSize: "12px",
        fontWeight: 600,
        borderRadius: "50%", // fully round
        border: "2px solid black",
        color: selectedLetter === letter ? "white" : "black",
        backgroundColor: selectedLetter === letter ? "black" : "transparent",
        transition: "all 0.3s ease",
        "&:hover": {
          backgroundColor: "black",
          color: "white",
          transform: "scale(1.1)",
        },
      }}
    >
      {letter}
    </Button>
  ))}
</Box>


          {/* Store Content */}
<Box sx={{ flex: 1 }}>
  {/* Search + Category Filter */}
  <Box
    sx={{
      display: "flex",
      flexDirection: { xs: "column", sm: "row" },
      gap: 2,
      mb: 4,
      alignItems: "center",
    }}
  >
    <TextField
      placeholder="Search for a store..."
      variant="outlined"
      size="small"
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setVisibleCount(8); // reset when searching
      }}
      sx={{ flex: 1, maxWidth: { xs: "100%", sm: "400px" } }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon color="action" />
          </InputAdornment>
        ),
      }}
    />
    <Select
      value={category}
      onChange={(e) => {
        setCategory(e.target.value);
        setVisibleCount(8); // reset when filtering
      }}
      size="small"
      sx={{ minWidth: 180 }}
    >
      <MenuItem value="All">All Categories</MenuItem>
      <MenuItem value="Fashion">Fashion</MenuItem>
      <MenuItem value="Electronics">Electronics</MenuItem>
      <MenuItem value="Food">Food</MenuItem>
      <MenuItem value="Luxury">Luxury</MenuItem>
    </Select>
  </Box>

  {/* Store Count */}
  <Typography
    variant="body1"
    sx={{ mb: 3, color: "text.secondary", fontWeight: 500 }}
  >
    Showing {filteredStores.length}{" "}
    {filteredStores.length === 1 ? "Store" : "Stores"}
  </Typography>

  {/* Store Grid */}
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: {
        xs: "1fr",
        sm: "1fr 1fr",
        md: "1fr 1fr 1fr 1fr",
      },
      gap: 3,
    }}
  >
    {filteredStores.slice(0, visibleCount).map((store) => (
      <Link key={store.id} href={`/shops/${store.name.toLowerCase().replace(/\s+/g, "-")}`}>
        <Card
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: 3,
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": { transform: "translateY(-5px)", boxShadow: 6 },
          }}
        >
          <CardMedia
            component="img"
            height="160"
            image={store.image}
            alt={store.name}
          />
          <CardContent sx={{ textAlign: "center" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {store.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {store.floor} • {store.category}
            </Typography>
          </CardContent>
        </Card>
      </Link>
    ))}
  </Box>

  {/* Load More / Show Less Button */}
  {filteredStores.length > 8 && (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      {visibleCount < filteredStores.length ? (
        <Button
          onClick={() => setVisibleCount((prev) => prev + 8)} // load 8 more
          sx={{
            border: "2px solid black",
            color: "black",
            backgroundColor: "transparent",
            px: 4,
            py: 1,
            borderRadius: "30px",
            fontWeight: 600,
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "black",
              color: "white",
              transform: "scale(1.05)",
            },
          }}
        >
          Load More
        </Button>
      ) : (
        <Button
          onClick={() => setVisibleCount(8)} // reset back to first 8
          sx={{
            border: "2px solid black",
            color: "black",
            backgroundColor: "transparent",
            px: 4,
            py: 1,
            borderRadius: "30px",
            fontWeight: 600,
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "black",
              color: "white",
              transform: "scale(1.05)",
            },
          }}
        >
          Show Less
        </Button>
      )}
    </Box>
  )}
</Box>

        </Box>
      </Box>

      {/* Map + Info */}
      <Box sx={{ mt: 12, px: { xs: 2, md: 6 }, display: "flex", flexWrap: "wrap", gap: 4 }}>
        <Box sx={{ flex: { xs: "1 1 100%", md: "0 0 60%" }, minHeight: "300px" }}>
          <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
            Explore The Mall
          </Typography>
          <Typography variant="body1" sx={{ mb: 2 }}>
            Every store covered. Plan your visit with our interactive map.
          </Typography>
          <Box
            sx={{
              width: "100%",
              height: "300px",
              backgroundColor: "#e0e0e0",
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              color: "#555",
            }}
          >
            Map Placeholder
          </Box>
          <Typography sx={{ mt: 1, fontWeight: "bold", cursor: "pointer", color: "primary.main" }}>
            View interactive map
          </Typography>
        </Box>
        <Box sx={{ flex: { xs: "1 1 100%", md: "0 0 35%" } }}>
          <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
            Visitor Info
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, lineHeight: 1.6 }}>
            Located throughout Garuda Mall you will find guest service desks where our team will be
            delighted to assist you with any of your queries or questions.
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.6 }}>
            To make your experience exceptional, make the most of our range of services, including:
          </Typography>
          <ul>
            <li>Free WiFi</li>
            <li>Valet parking</li>
            <li>Delivery Service</li>
          </ul>
          <Typography sx={{ fontWeight: "bold", cursor: "pointer", color: "primary.main", mt: 1 }}>
            View all services
          </Typography>
        </Box>
      </Box>

      {/* Social Media */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 3, mt: 10, mb: 6 }}>
        <IconButton
          component="a"
          href="https://facebook.com"
          target="_blank"
          rel="noopener"
          sx={{
            bgcolor: "#3b5998",
            color: "#fff",
            "&:hover": { bgcolor: "#2d4373" },
          }}
        >
          <FacebookIcon />
        </IconButton>
        <IconButton
          component="a"
          href="https://twitter.com"
          target="_blank"
          rel="noopener"
          sx={{
            bgcolor: "#1da1f2",
            color: "#fff",
            "&:hover": { bgcolor: "#0d95e8" },
          }}
        >
          <TwitterIcon />
        </IconButton>
        <IconButton
          component="a"
          href="https://instagram.com"
          target="_blank"
          rel="noopener"
          sx={{
            bgcolor: "#e4405f",
            color: "#fff",
            "&:hover": { bgcolor: "#d81b60" },
          }}
        >
          <InstagramIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
