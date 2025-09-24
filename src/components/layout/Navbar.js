"use client";

import { useState, useEffect  } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse,
  Grid,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { shopsData, diningData, bookingData } from "@/components/data/storesData";
import Link from "next/link";
import { useRouter } from "next/router";

const normalizeName = (name) =>
  name
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "") // remove special chars
    .trim()
    .replace(/\s+/g, "-"); // replace spaces with dashes

const mallLocations = [
  { name: "Garuda Mall - Magrath Road", url: "https://magrath-garudamall.netlify.app/" },
  { name: "Garuda Mall - Mysore", url: "https://mysore-garudamall.netlify.app/" },
  { name: "Garuda Mall - Yelhanka", url: "https://Yelhanka-garudamall.netlify.app/" },
  { name: "Garuda Mall - Swagath", url: "https://swagath-garudamall.netlify.app/" },
];

const categories = [
  {
    name: "STORE",
    link: "/shops",
    mega: {
      featured: [
        "Style & Union — Lower Ground",
        "MR. DIY — Lower Ground",
        "V Mart — Lower Ground",
        "Decathlon — Upper Ground & First Floor",
        "Spinny",
      ],
      spotlight: {
        img: "/shop/shop-fashion.jpg",
        title: "IN THE SPOTLIGHT",
        desc: "Discover the latest shopping experiences at our mall.",
        link: "/shops",
      },
    },
  },
  {
    name: "ENTERTAINMENT",
    link: "/booking",
    mega: {
      featured: ["PVR — First Floor"],
      brands: [],
      occasions: [],
      spotlight: {
        img: "/shop/booking-movie.jpg",
        title: "Entertainment at Garuda",
        desc: "Catch the latest blockbusters and family movies at PVR.",
        link: "/booking",
      },
    },
  },
  {
    name: "DINE IN",
    link: "/dining",
    mega: {
      featured: ["KFC — 2nd Floor"],
      brands: [],
      occasions: [],
      spotlight: {
        img: "/shop/dining.jpg",
        title: "Dine at Garuda",
        desc: "Enjoy delicious meals with your family and friends at KFC.",
        link: "/dining",
      },
    },
  },
  {
    name: "VISIT US",
    link: "/visit",
  },
];


const getStoreWithCategory = (storeName) => {
  for (const category of categories) {
    if (category.mega?.brands?.some(brand => brand.toLowerCase() === storeName.toLowerCase())) {
      return {
        name: storeName,
        category: category.link.replace("/", ""), // e.g., "shops", "booking"
      };
    }
  }
  return { name: storeName, category: "shops" }; // default
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState({});
  const [hoverMenu, setHoverMenu] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  // ✅ Search state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredStores, setFilteredStores] = useState([]);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);

  const handleStoreClick = (store) => {
  router.push(`/shops/${normalizeName(store.name).toLowerCase()}#top`);
};

  const handleDropdown = (name) => {
    setOpenDropdown((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleMouseEnter = (cat) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setHoverMenu(cat);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => setHoverMenu(null), 300);
    setHoverTimeout(timeout);
  };

  



const router = useRouter();
  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(6px)",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
          height: { xs: 70, md: 70 },
          boxShadow: "none",
        }}
        elevation={0}
      >
       <Toolbar
  sx={{
    position: "relative",
    minHeight: { xs: 60, md: 80 },
    px: { xs: 2, md: 5 },
  }}
>
  {/* ===== LEFT: Logo ===== */}
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      flex: { xs: "unset", md: 1 },
    }}
  >
    <Link href="/" passHref>
      <img
        src="/garuda-logo-nobg.png"
        alt="Logo"
        style={{
          height: 50,
          objectFit: "contain",
          cursor: "pointer",
        }}
      />
    </Link>
  </Box>

  {/* ===== CENTER: Categories ===== */}
  <Box
    sx={{
      flex: 2,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 5,
      whiteSpace: "nowrap",
    }}
  >
    {categories.map((cat) => (
      <Box
        key={cat.name}
        onMouseEnter={() => handleMouseEnter(cat)}
        onMouseLeave={handleMouseLeave}
        sx={{
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          gap: 0.5,
        }}
      >
        <Link href={cat.link} passHref style={{ textDecoration: "none" }}>
          <Typography
            sx={{
              position: "relative",
              fontWeight: 400,
              fontFamily: "'Crimson Pro', serif",
              color: "white",
              cursor: "pointer",
              "&:after": {
                content: '""',
                position: "absolute",
                bottom: -4,
                left: 0,
                width: "0%",
                height: "2px",
                backgroundColor: "#FFD700",
                transition: "width 0.3s ease",
              },
              "&:hover:after": { width: "100%" },
            }}
          >
            {cat.name}
          </Typography>
        </Link>
        {cat.mega &&
          (hoverMenu?.name === cat.name ? (
            <ExpandLess sx={{ color: "white", fontSize: 20 }} />
          ) : (
            <ExpandMore sx={{ color: "white", fontSize: 20 }} />
          ))}
      </Box>
    ))}
  </Box>

  {/* ===== RIGHT: Location Dropdown (Desktop only) ===== */}
  <Box
    sx={{
      flex: 1,
      display: { xs: "none", md: "flex" },
      alignItems: "center",
      justifyContent: "flex-end",
    }}
  >
    <LocationOnIcon sx={{ color: "rgb(28, 100, 176)", fontSize: 22, mr: 1 }} />

    <FormControl
      variant="standard"
      sx={{
        minWidth: 200,
        "& .MuiInputBase-root": {
          color: "white",
          fontSize: "1rem",
          borderRadius: "8px",
          padding: "8px 10px",
        },
        "& .MuiSelect-icon": {
          color: "white",
          fontSize: 22,
        },
      }}
    >
      <Select
  disableUnderline
  defaultValue="Garuda Mall - Mysore"
  onChange={(e) => {
    const selectedMall = mallLocations.find(
      (m) => m.name === e.target.value
    );
    if (selectedMall) {
      window.open(selectedMall.url, "_self");
    }
  }}
  MenuProps={{
    PaperProps: {
      sx: {
        zIndex: 2000,
        borderRadius: "12px",
        background: "transparent", // ✅ fully transparent background
        boxShadow: "none",         // remove shadow so it blends
        color: "white",
        maxHeight: 350,
        "& .MuiMenuItem-root": {
          fontSize: "1rem",
          padding: "10px 16px",
          borderRadius: "6px",
          transition: "all 0.2s ease",
          "&:hover": {
            background: "rgba(92,224,229,0.15)", // subtle hover glow
            color: "#5CE0E5",
          },
          "&.Mui-selected": {
            background: "rgba(92,224,229,0.25)",
            color: "#5CE0E5",
            fontWeight: "500",
          },
        },
      },
    },
  }}
>
  {mallLocations.map((mall) => (
    <MenuItem
      key={mall.name}
      value={mall.name}
      onClick={() => window.open(mall.url, "_self")}
    >
      {mall.name}
    </MenuItem>
  ))}
</Select>

    </FormControl>
  </Box>

  {/* ===== MOBILE: Hamburger Menu ===== */}
  <Box
    sx={{
      display: { xs: "flex", md: "none" },
      alignItems: "center",
      ml: "auto",
    }}
  >
    <IconButton onClick={toggleDrawer} sx={{ color: "white" }}>
      <MenuIcon fontSize="large" />
    </IconButton>
  </Box>
</Toolbar>



        {searchOpen && filteredStores.length > 0 && (
  <Box
    sx={{
      position: "absolute",
      top: "65px",
      right: "20px",
      width: "250px",
      background: "white",
      color: "black",
      borderRadius: "0px",
      boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
      zIndex: 1500,
      p: 1,
    }}
  >
    {filteredStores.map((store, idx) => {
      // Find the category object for this store
      const category = categories.find(cat =>
        cat.mega?.brands?.some(brand => brand.toLowerCase() === store.toLowerCase())
      );

      // Use the category link if found, otherwise default to /shops
      const categoryLink = category?.link || "/shops";

      return (
        <Box
          key={idx}
          sx={{
            p: 1,
            cursor: "pointer",
            "&:hover": { backgroundColor: "#f5f5f5" },
          }}
          onClick={() => {
            setSearchOpen(false);
            setSearchQuery("");
            setFilteredStores([]);
            setOpen(false);

            // Navigate using the correct category
            router.push(
              `${categoryLink}/${store.toLowerCase().replace(/\s+/g, "-")}`
            );
          }}
        >
          <Typography fontWeight={600}>{store}</Typography>
          {category && (
            <Typography variant="caption" color="text.secondary">
              {category.name}
            </Typography>
          )}
        </Box>
      );
    })}
  </Box>
)}




        {/* Mega Menu (Desktop) */}
        {hoverMenu?.mega && (
          <Box
  onMouseEnter={() => handleMouseEnter(hoverMenu)}
  onMouseLeave={handleMouseLeave}
  sx={{
    position: "absolute",
    top: "100%",
    left: "50%",
    transform: "translateX(-50%)",
    background: "white",
    color: "black",
    py: 6,
    px: { xs: 2, md: 4 },
    boxShadow: "0px 8px 25px rgba(0,0,0,0.15)",
    zIndex: 1200,
    borderRadius: 2,
    maxWidth: "1200px",
    display: "flex",
    flexDirection: "row",   // side-by-side layout
    gap: 4,
  }}
>
  {/* Left: Featured Categories */}
  <Box sx={{ flex: 1 }}>
    <Typography sx={{ fontWeight: "bold", mb: 2, fontSize: 16 }}>
      FEATURED CATEGORIES
    </Typography>
    {hoverMenu?.mega?.featured?.map((item) => (
      <Typography
        key={item}
        sx={{
          py: 0.7,
          fontSize: 14,
          cursor: "pointer",
          position: "relative",
          "&:after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "0%",
            height: "2px",
            backgroundColor: "#1976d2",
            transition: "width 0.3s ease",
          },
          "&:hover:after": {
            width: "100%",
          },
        }}
      >
        {item}
      </Typography>
    ))}
  </Box>

  {/* Right: Spotlight Image + Button */}
  <Box
    sx={{
      flex: 1,
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    }}
  >
    <img
      src={hoverMenu?.mega?.spotlight?.img || "/shop/shop-fashion.jpg"}
      alt="spotlight"
      style={{
        width: "100%",
        maxWidth: "500px",
        height: "auto",
        borderRadius: 0,
        boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
      }}
    />
    <Typography sx={{ fontSize: 14, mt: 2, mb: 2 }}>
      {hoverMenu?.mega?.spotlight?.desc}
    </Typography>
    <Link href="/shops" passHref>
      <Box
        component="button"
        sx={{
          width: "100%",
          maxWidth: "500px",
          py: 1.2,
          fontSize: 14,
          fontWeight: "bold",
          border: "1px solid rgba(0,0,0,0.5)",
          background: "transparent",
          color: "black",
          borderRadius: "0px",
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": { background: "rgba(0,0,0,0.05)" },
        }}
      >
        View All Shops
      </Box>
    </Link>
  </Box>
</Box>

        )}
      </AppBar>

      {/* Mobile Drawer unchanged ... */}
<Drawer
  anchor="right"
  open={mobileOpen}
  onClose={toggleDrawer}
  PaperProps={{
    sx: { width: "80%", backgroundColor: "rgba(0,0,0,0.9)", color: "white" },
  }}
>
  <Box>
    {/* Top Bar */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        py: 2,
        borderBottom: "1px solid rgba(255,255,255,0.2)",
      }}
    >
      {/* ✅ Location Selector Mobile only */}
      <Box sx={{ display: "flex", alignItems: "center", flex: 0 }}>
        <LocationOnIcon sx={{ color: "rgb(28, 100, 176)", fontSize: 22, mr:0 }} />

        <FormControl
          variant="standard"
          sx={{
            flex: 1,
            "& .MuiInputBase-root": {
              color: "white",
              fontSize: "0.95rem",
              borderRadius: "8px",
              padding: "6px 8px",
            },
            "& .MuiSelect-icon": {
              color: "white",
              fontSize: 20,
            },
          }}
        >
          <Select
            disableUnderline
            defaultValue="Garuda Mall - Mysore"
            onChange={(e) => {
              const selectedMall = mallLocations.find(
                (m) => m.name === e.target.value
              );
              if (selectedMall) {
                window.open(selectedMall.url, "_self");
              }
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  zIndex: 2000,
                  borderRadius: "12px",
                  background: "rgba(0,0,0,0.95)",
                  boxShadow: "0px 4px 10px rgba(0,0,0,0.5)",
                  color: "white",
                  maxHeight: 300,
                  "& .MuiMenuItem-root": {
                    fontSize: "0.95rem",
                    padding: "10px 16px",
                    borderRadius: "6px",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      background: "rgba(92,224,229,0.15)",
                      color: "#5CE0E5",
                    },
                    "&.Mui-selected": {
                      background: "rgba(92,224,229,0.25)",
                      color: "#5CE0E5",
                      fontWeight: "500",
                    },
                  },
                },
              },
            }}
          >
            {mallLocations.map((mall) => (
              <MenuItem
                key={mall.name}
                value={mall.name}
                onClick={() => window.open(mall.url, "_self")}
              >
                {mall.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Close button on the right */}
      <IconButton onClick={toggleDrawer} sx={{ color: "white", ml: 1 }}>
        <CloseIcon />
      </IconButton>
    </Box>

    {/* Mobile Categories */}
    <List>
      {categories.map((cat) => (
        <Box key={cat.name}>
          <ListItem disablePadding sx={{ display: "flex", alignItems: "center" }}>
            <ListItemButton
              component="a"
              href={cat.link}
              sx={{ flexGrow: 1 }}
              onClick={toggleDrawer}
            >
              <ListItemText primary={cat.name} sx={{ color: "white" }} />
            </ListItemButton>

            {cat.mega && (
              <IconButton
                onClick={() => handleDropdown(cat.name)}
                sx={{ color: "white", ml: 1 }}
              >
                {openDropdown[cat.name] ? <ExpandLess /> : <ExpandMore />}
              </IconButton>
            )}
          </ListItem>

          {cat.mega && (
            <Collapse in={openDropdown[cat.name]} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {cat.mega.featured.map((item) => (
                  <ListItemButton
                    key={item}
                    sx={{ pl: 4 }}
                    component="a"
                    href={cat.link}
                    onClick={toggleDrawer}
                  >
                    <ListItemText
                      primary={item}
                      sx={{ color: "rgba(255,255,255,0.8)" }}
                    />
                  </ListItemButton>
                ))}
              </List>
            </Collapse>
          )}
        </Box>
      ))}
    </List>
  </Box>
</Drawer>

    </>
  );
}
