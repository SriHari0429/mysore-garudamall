"use client";

import { useState } from "react";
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
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Link from "next/link";

const categories = [
  {
    name: "SHOPS",
    link: "/shops",
    mega: {
      featured: [
        "Electronics",
        "Fashion - Children",
        "Beauty & Fragrances",
        "Fashion - Men",
        "Fashion - Women",
        "Home",
        "New Stores",
        "Toys",
      ],
      brands: [
        "Bvlgari",
        "Cartier",
        "Chloé",
        "Chopard",
        "Christian Louboutin",
        "Henry Jacques",
        "Level Shoes",
        "Louis Vuitton",
        "Tiffany & Co.",
        "Chanel",
      ],
      occasions: [
        "Anniversary",
        "Back to School",
        "Birthday",
        "Eid",
        "Festive Season",
        "Gifts for Her",
        "Gifts for Him",
        "Housewarming",
        "Souvenirs",
        "Travel",
        "Wedding",
      ],
      spotlight: {
        img: "/images/chinatown.jpg",
        title: "IN THE SPOTLIGHT",
        desc: "Chinatown is the latest addition to Dubai Mall, located on the first floor opposite the Dubai Ice Rink.",
        link: "/shops/chinatown",
      },
    },
  },
  {
    name: "BOOKING",
    link: "/booking",
  },
  {
    name: "DINING",
    link: "/dining",
  },
  {
    name: "VISIT",
    link: "/visit",
  },
  {
    name: "EVENTS",
    link: "/events",
  },
  { name: "MAPS", link: "/maps" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openShopDropdown, setOpenShopDropdown] = useState(false);
  const [hoverMenu, setHoverMenu] = useState(null);
  const [hoverTimeout, setHoverTimeout] = useState(null);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);
  const toggleShopDropdown = () => setOpenShopDropdown(!openShopDropdown);

  const handleMouseEnter = (cat) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setHoverMenu(cat);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => setHoverMenu(null), 200);
    setHoverTimeout(timeout);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(6px)",
          borderBottom: "1px solid rgba(255,255,255,0.2)",
          boxShadow: "none",
        }}
        elevation={0}
      >
        <Toolbar sx={{ justifyContent: "center", minHeight: 80 }}>
          {/* Hamburger (Mobile) */}
          <Box sx={{ display: { xs: "block", md: "none" }, position: "absolute", left: 16 }}>
            <IconButton onClick={toggleDrawer} sx={{ color: "white" }}>
              <MenuIcon />
            </IconButton>
          </Box>

          {/* Navbar Wrapper */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 15,
              width: "100%",
              maxWidth: "1400px",
              px: { xs: 2, md: 6 },
            }}
          >
            {/* Desktop categories */}
            {categories.slice(0, 3).map((cat) => (
              <Box
                key={cat.name}
                onMouseEnter={() => handleMouseEnter(cat)}
                onMouseLeave={handleMouseLeave}
                sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}
              >
                <Link href={cat.link} passHref>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      color: "white",
                      cursor: "pointer",
                      "&:hover": { color: "#FFD700" },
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

            {/* Logo */}
            <Box sx={{ cursor: "pointer" }}>
              <Link href="/" passHref>
                <img src="/garuda-logo-nobg.png" alt="Logo" style={{ height: 55 }} />
              </Link>
            </Box>

            {categories.slice(3, 6).map((cat) => (
              <Box
                key={cat.name}
                onMouseEnter={() => handleMouseEnter(cat)}
                onMouseLeave={handleMouseLeave}
                sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 0.5 }}
              >
                <Link href={cat.link} passHref>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      color: "white",
                      cursor: "pointer",
                      "&:hover": { color: "#FFD700" },
                    }}
                  >
                    {cat.name}
                  </Typography>
                </Link>
              </Box>
            ))}
          </Box>
        </Toolbar>

        {/* Mega Menu (Desktop) */}
        {hoverMenu?.mega && (
          <Box
            onMouseEnter={() => handleMouseEnter(hoverMenu)}
            onMouseLeave={handleMouseLeave}
            sx={{
              position: "absolute",
              top: "100%",
              left: 0,
              width: "100%",
              background: "white",
              color: "black",
              py: 6,
              px: 50,
              boxShadow: "0px 8px 25px rgba(0,0,0,0.15)",
              display: { xs: "none", md: "block" },
              zIndex: 1200,
            }}
          >
            <Grid container spacing={6}>
              <Grid item xs={12} md={3}>
                <Typography sx={{ fontWeight: "bold", mb: 2, fontSize: 16 }}>FEATURED CATEGORIES</Typography>
                {hoverMenu?.mega?.featured?.map((item) => (
                  <Typography key={item} sx={{ py: 0.7, fontSize: 14, cursor: "pointer", "&:hover": { color: "#1976d2" } }}>
                    {item}
                  </Typography>
                ))}
              </Grid>
              <Grid item xs={12} md={3}>
                <Typography sx={{ fontWeight: "bold", mb: 2, fontSize: 16 }}>BRAND</Typography>
                {hoverMenu?.mega?.brands?.map((brand) => (
                  <Typography key={brand} sx={{ py: 0.7, fontSize: 14, cursor: "pointer", "&:hover": { color: "#1976d2" } }}>
                    {brand}
                  </Typography>
                ))}
              </Grid>
              <Grid item xs={12} md={3}>
                <Typography sx={{ fontWeight: "bold", mb: 2, fontSize: 16 }}>OCCASIONS</Typography>
                {hoverMenu?.mega?.occasions?.map((occasion) => (
                  <Typography key={occasion} sx={{ py: 0.7, fontSize: 14, cursor: "pointer", "&:hover": { color: "#1976d2" } }}>
                    {occasion}
                  </Typography>
                ))}
              </Grid>
              <Grid item xs={12} md={3} textAlign="center">
                <img
                  src="/shop/shop-fashion.jpg"
                  alt="spotlight"
                  style={{
                    width: "100%",
                    maxWidth: "550px",
                    borderRadius: 10,
                    marginBottom: "10px",
                    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
                    display: "block",
                    marginLeft: "auto",
                    marginRight: "auto",
                  }}
                />
                <Typography sx={{ fontSize: 14, mb: 2 }}>{hoverMenu?.mega?.spotlight?.desc}</Typography>
                <Link href="/shops" passHref>
                  <Box
                    component="button"
                    sx={{
                      width: "100%",
                      py: 1.2,
                      fontSize: 14,
                      fontWeight: "bold",
                      border: "1px solid rgba(0,0,0,0.5)",
                      background: "transparent",
                      color: "black",
                      borderRadius: "8px",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": { background: "rgba(0,0,0,0.05)" },
                    }}
                  >
                    View All Shops
                  </Box>
                </Link>
              </Grid>
            </Grid>
          </Box>
        )}
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={toggleDrawer}
        PaperProps={{
          sx: { width: "80%", backgroundColor: "rgba(0,0,0,0.9)", color: "white" },
        }}
      >
        <Box>
          {/* Top Bar */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 2, borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
            <Link href="/" passHref>
              <img src="/garuda-logo-nobg.png" alt="Logo" style={{ height: 45, cursor: "pointer" }} />
            </Link>
            <IconButton onClick={toggleDrawer} sx={{ color: "white" }}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Mobile Categories */}
          <List>
            {categories.map((cat) => (
              <Box key={cat.name}>
                <ListItem disablePadding>
                  <ListItemButton onClick={cat.name === "SHOPS" ? toggleShopDropdown : toggleDrawer}>
                    <ListItemText primary={cat.name} sx={{ color: "white" }} />
                    {cat.name === "SHOPS" &&
                      (openShopDropdown ? <ExpandLess sx={{ color: "white" }} /> : <ExpandMore sx={{ color: "white" }} />)}
                  </ListItemButton>
                </ListItem>

                {/* SHOPS subcategories */}
                {cat.name === "SHOPS" && (
                  <Collapse in={openShopDropdown} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {cat.mega.featured.map((item) => (
                        <ListItemButton
                          key={item}
                          sx={{ pl: 4 }}
                          component="a"
                          href="/shops"
                          onClick={toggleDrawer}
                        >
                          <ListItemText primary={item} sx={{ color: "rgba(255,255,255,0.8)" }} />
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
