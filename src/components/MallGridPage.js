"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  InputAdornment,
  Stack,
  useMediaQuery,
  Grid,
  IconButton, 
  List, 
  ListItem, 
  ListItemIcon, 
  ListItemText
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const alphabet = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

const shopImages  = [
  { src: "/shop/logo/apple-logo.jpg", label: "Apple" },
  { src: "/shop/logo/h&m-logo.jpg", label: "H&M" },
  { src: "/shop/logo/zara-logo.jpg", label: "Zara" },
];

const diningImages = [
  { src: "/images/kfc.jpg", label: "KFC" },
];

const bookingImages = [
  { src: "/images/book1.jpg", label: "PVR Cinemas" },
];



export default function MallGridPage({ pageTitle, heroImage, stores }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedLetter, setSelectedLetter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);
  const router = useRouter();
  const path = router.pathname.split("/").pop();


  const imagesMap = {
    shops: shopImages,
    dining: diningImages,
    booking: bookingImages,
  };
   const getHeroImage = () => {
    if (path === "dining") return activeCategory.image;
    if (path === "shops") return "/shop/zara1.jpg"; // you can make dynamic per store later
    if (path === "booking") return "/entertainment.jpg"; // dynamic for booking types
    return "/images/default-hero.jpg";
  };

  // Heading logic
  const getHeading = () => {
    if (path === "dining") return activeCategory.heading;
    if (path === "shops") return "Shops";
    if (path === "booking") return "Entertainment";
    return pageHeading || "Welcome";
  };

  // Scroll to #top when page loads
  useEffect(() => {
    if (typeof window !== "undefined") {
      const topElement = document.getElementById("top");
      if (topElement) topElement.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Filter logic
  const filteredStores = stores.filter((store) => {
    const matchesCategory = category === "All" || store.category === category;
    const matchesSearch = store.name.toLowerCase().includes(search.toLowerCase());
    const matchesLetter =
      selectedLetter === "All" || store.name[0].toUpperCase() === selectedLetter;
    return matchesCategory && matchesSearch && matchesLetter;
  });


  const diningCategories  = [
    { key: "fineDine", label: "Fine Dine", heading: "DINEIN", image: "/dine-fine.jpg" },
  ];

  const [activeCategory, setActiveCategory] = useState(diningCategories[0]);
  

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 8, filteredStores.length));
  };

  const loadLess = () => {
    setVisibleCount((prev) => Math.max(prev - 8, 8));
  };

  return (
    <Box>
{/* ===== Hero Section ===== */}
<Box
  id="top"
  sx={{
    width: "100%",
    height: { xs: "60vh", md: "80vh" },
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    flexDirection: "column",
  }}
>
  {/* Background Image */}
  <Box
    component="img"
    src={getHeroImage()}
    alt={`${getHeading()} Hero`}
    sx={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      zIndex: 1,
      filter: "brightness(0.6)",
      transition: "all 0.5s ease",
    }}
  />

  {/* Heading */}
  <Typography
    variant="h2"
    sx={{
      zIndex: 2,
      color: "white",
      fontWeight: "light",
      textAlign: "center",
      fontSize: { xs: "3rem", md: "8rem" },
      fontFamily: "'Dupincel Large Book', sans-serif",
      textTransform: "uppercase",
      letterSpacing: 2,
      mb: 2,
      transition: "all 0.3s ease",
    }}
  >
    {getHeading()}
  </Typography>
</Box>



      {/* ===== Filters + Grid Section ===== */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 3,
          px: { xs: 3, md: 25 },
          mt: 4,
        }}
      >
        {/* Alphabet Filter */}
        <Box sx={{ display: { xs: "none", md: "block" }, minWidth: 120 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>
            Filter by Letter
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 1 }}>
            {alphabet.map((letter) => (
              <Button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                sx={{
                  minWidth: 30,
                  height: 30,
                  fontSize: 12,
                  border: "1px solid #ddd",
                  backgroundColor: selectedLetter === letter ? "#000" : "#fafafa",
                  color: selectedLetter === letter ? "#fff" : "#555",
                  "&:hover": { backgroundColor: "#000", color: "#fff" },
                }}
              >
                {letter}
              </Button>
            ))}
          </Box>
          <Button onClick={() => setSelectedLetter("All")} sx={{ mt: 1, fontSize: 14 }}>
            Clear
          </Button>
        </Box>

        {/* Main Grid */}
        <Box sx={{ flex: 1 }}>
          {/* Search + Category */}
          <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, mb: 4 }}>
            <TextField
              placeholder={`Search ${pageTitle.toLowerCase()}...`}
              variant="outlined"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ flex: 1 }}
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
              onChange={(e) => setCategory(e.target.value)}
              size="small"
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="All">All</MenuItem>
              {[...new Set(stores.map((s) => s.category))].map((cat) => (
                <MenuItem key={cat} value={cat}>{cat}</MenuItem>
              ))}
            </Select>
          </Box>

<Grid container 
  rowSpacing={2}        // smaller vertical gap
  columnSpacing={8}     // bigger horizontal gap
  justifyContent="flex-start"
>
  {filteredStores.slice(0, visibleCount).map((store, index) => (
    <Grid
      item
      key={`${store.id}-${index}`}
      xs={6}   // 2 per row on mobile
      sm={4}   // 3 per row tablet
      md={3}   // 4 per row desktop
      sx={{ display: "flex" }} // flex to make equal height
    >
      <Link
        href={`/${pageTitle.toLowerCase()}/${store.name
          .toLowerCase()
          .replace(/\s+/g, "-")}#top`}
        passHref
        style={{ textDecoration: "none", width: "100%" }}
      >
        <Box
          sx={{
            width: "105%",
            minHeight: { xs: 110, sm: 130, md: 140 }, // taller, flexible height
            border: "1px solid #e0e0e0",
            borderRadius: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            p: 3,
            backgroundColor: "#fff",
            transition: "all 0.3s ease",
            "&:hover": {
              backgroundColor: "#f9f9f9",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              transform: "scale(1.05)",
            },
          }}
        >
          {/* Logo wrapper */}
          <Box
            sx={{
              width: { xs: "70px", sm: "90px", md: "110px" },
              height: { xs: "50px", sm: "65px", md: "80px" },
              mb: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src={store.image}
              alt={store.name}
              sx={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",
              }}
            />
          </Box>

          {/* Store name */}
          <Typography
            sx={{
              fontWeight: "bold",
              color: "#000",
              fontSize: { xs: "0.9rem", sm: "1rem" },
            }}
          >
            {store.name}
          </Typography>

          {/* Floor */}
          <Typography
            sx={{
              color: "text.secondary",
              fontSize: { xs: "0.75rem", sm: "0.85rem" },
            }}
          >
            {store.floor}
          </Typography>
        </Box>
      </Link>
    </Grid>
  ))}
</Grid>

          {/* Load More */}
 <Box>
      {/* Buttons */}
      <Box
        sx={{
          textAlign: "center",
          mt: 4,
          display: "flex",
          justifyContent: "center",
          gap: 4,
        }}
      >
        {/* Up Arrow */}
        {visibleCount > 8 && (
          <IconButton
  onClick={loadLess}
  sx={{
    position: "relative",
    bgcolor: "#5CE0E5",
    color: "#fff",
    width: 60,
    height: 60,
    "&:hover": { bgcolor: "#45c4d4", transform: "scale(1.1)" },
    transition: "all 0.3s ease",
    "&::after": {
      content: '""',
      position: "absolute",
      top: "50%",
      left: "50%",
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      border: "2px solid #5CE0E5",
      transform: "translate(-50%, -50%) scale(1)",
      animation: "pulse 1s infinite",
    },
  }}
>
            <KeyboardArrowUpIcon fontSize="large" />
          </IconButton>
        )}

        {/* Down Arrow */}
        {visibleCount < filteredStores.length && (
          <IconButton
  onClick={loadMore}
  sx={{
    position: "relative",
    bgcolor: "#5CE0E5",
    color: "#fff",
    width: 60,
    height: 60,
    "&:hover": { bgcolor: "#45c4d4", transform: "scale(1.1)" },
    transition: "all 0.3s ease",
    "&::after": {
      content: '""',
      position: "absolute",
      top: "50%",
      left: "50%",
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      border: "2px solid #5CE0E5",
      transform: "translate(-50%, -50%) scale(1)",
      animation: "pulse 1s infinite",
    },
  }}
>
            <KeyboardArrowDownIcon fontSize="large" />
          </IconButton>
        )}
      </Box>

      {/* Keyframes animation */}
      <style>
  {`
    @keyframes pulse {
      0% {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
      }
      100% {
        transform: translate(-50%, -50%) scale(1.4);
        opacity: 0;
      }
    }
  `}
</style>
    </Box>
        </Box>

        
      </Box>
      <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 4,
        px: 3,
        py: 6,
      }}
    >
      {/* Left: Map Image */}
<Box
  sx={{
    flex: 2,
    height: 500,
    borderRadius: 0,
    overflow: "hidden", // ensures image stays inside box
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <Box
    component="img"
    src="" // 🔥 replace with your actual image path
    alt="Map"
    sx={{
      width: "100%",
      height: "100%",
      objectFit: "contain", // makes sure it fills nicely
    }}
  />
</Box>


      {/* Right: Visitor Info */}

<Box
  sx={{
    flex: 1,
    textAlign: "center",
    px: { xs: 2, md: 0 }, // padding for small screens
    py: 4,
  }}
>
  {/* Heading with black lines */}
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      mb: 3,
    }}
  >
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: { xs: "80px", md: "150px" },
        mx: { xs: 1.5, md: 2 },
      }}
    />
    <Typography
      variant="h4"
      fontWeight="bold"
      sx={{ whiteSpace: "nowrap", color: "black" }}
    >
      Visitor Info
    </Typography>
    <Box
      sx={{
        flexGrow: 1,
        height: "2px",
        bgcolor: "black",
        maxWidth: { xs: "80px", md: "150px" },
        mx: { xs: 1.5, md: 2 },
      }}
    />
  </Box>

  {/* Content */}
  <Typography
    variant="body1"
    sx={{
      mb: 2,
      color: "text.secondary",
      maxWidth: "650px",
      mx: "auto", // center paragraphs
    }}
  >
    Located throughout Garuda Mall you will find guest service desks where
    our team will be delighted to assist you with any of your queries or
    questions.
  </Typography>

  <Typography
    variant="body1"
    sx={{
      mb: 3,
      color: "text.secondary",
      maxWidth: "650px",
      mx: "auto",
    }}
  >
    To make your experience exceptional, make the most of our range of
    services, including:
  </Typography>

  {/* Service List */}
  <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
    <List sx={{ width: "100%", maxWidth: 360, textAlign: "left" }}>
      {["Free WiFi", "Valet parking", "Delivery Service"].map((item, index) => (
        <ListItem key={index} disablePadding sx={{ mb: 1 }}>
          <ListItemIcon sx={{ minWidth: "36px" }}>
            <CheckCircleIcon sx={{ color: "black" }} />
          </ListItemIcon>
          <ListItemText
            primary={item}
            primaryTypographyProps={{
              fontSize: "1rem",
              fontWeight: 500,
              color: "text.primary",
            }}
          />
        </ListItem>
      ))}
    </List>
  </Box>

  {/* Button */}
  <Button
    variant="contained"
    sx={{
      bgcolor: "black",
      color: "white",
      borderRadius: "30px",
      px: 3,
      py: 1,
      fontWeight: 600,
      textTransform: "none",
      boxShadow: 3,
      "&:hover": {
        bgcolor: "#333",
      },
    }}
  >
    View all services
  </Button>
</Box>

    </Box>  
    </Box>
  );
}
