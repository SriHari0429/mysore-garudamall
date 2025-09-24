"use client";

import Link from "next/link";
import { Box, Container, Grid, Typography, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TwitterIcon from "@mui/icons-material/Twitter";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#f8f8f8",
        color: "#333",
        borderTop: "1px solid #e0e0e0",
        mt: 6,
        pt: 6,
        pb: 3,
        fontFamily: "'Roboto', sans-serif",
      }}
    >
      <Container maxWidth="lg">
        {/* Top Row: Social + Logo */}
        <Grid
          container
          spacing={4}
          justifyContent="space-between"
          alignItems="center"
        >
          {/* Social Media */}
          <Grid item xs={12} md={3} sx={{ textAlign: { xs: "center", md: "left" } }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              FOLLOW US
            </Typography>
            <Box>
              <IconButton color="inherit" component="a" href="https://facebook.com" target="_blank"><FacebookIcon /></IconButton>
              <IconButton color="inherit" component="a" href="https://twitter.com" target="_blank"><TwitterIcon /></IconButton>
              <IconButton color="inherit" component="a" href="https://youtube.com" target="_blank"><YouTubeIcon /></IconButton>
              <IconButton color="inherit" component="a" href="https://instagram.com" target="_blank"><InstagramIcon /></IconButton>
            </Box>
          </Grid>

          {/* Logo */}
          <Grid item xs={12} md={3} sx={{ textAlign: "center" }}>
            <Link href="/">
              <Box
                component="img"
                src="/garuda-logo-nobg.png"
                alt="Garuda Mall Logo"
                sx={{
                  maxWidth: "160px",
                  height: "auto",
                  cursor: "pointer",
                  transition: "transform 0.3s",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              />
            </Link>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box sx={{ borderTop: "1px solid #e0e0e0", my: 4 }} />

        {/* Middle Links */}
        <Grid container spacing={{ xs: 3, md: 6 }}>
          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              VISITOR INFORMATION
            </Typography>
            <Link href="/visit" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                Visit Us
              </Typography>
            </Link>
      
            <Link href="/shops" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                Store
              </Typography>
            </Link>
            <Link href="/dining" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                Dining
              </Typography>
            </Link>
            <Link href="/booking" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                Entertainment
              </Typography>
            </Link>
          </Grid>

          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              ABOUT US
            </Typography>
            <Link href="/about" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                About Garuda Mall
              </Typography>
            </Link>
          </Grid>

          <Grid item xs={6} md={3} display={{ xs: "none", md: "block" }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              MORE
            </Typography>
            
            <Link href="/privacy" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                Privacy Policy
              </Typography>
            </Link>
            <Link href="/terms" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                Terms & Conditions
              </Typography>
            </Link>
            <Link href="/parking-faqs" style={{ textDecoration: "none" }}>
              <Typography variant="body2" sx={{ "&:hover": { color: "primary.main", cursor: "pointer" } }}>
                Parking FAQs
              </Typography>
            </Link>

            
          </Grid>

          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              CONTACT US
            </Typography>
            <Typography variant="body2">BANGALORE: GARUDA MALL</Typography>
            <Typography variant="body2">enquiry@garudamall.com</Typography>
          </Grid>
          {/* Footer */}
<Box
  sx={{
    color: "black",
    py: 0,
    px: { xs: 0, md: 0 },
  }}
>
  <Grid container spacing={4} justifyContent="space-between" alignItems="center">
    {/* Other footer sections here */}

    {/* Mall Location Map */}
    <Grid item xs={12} sm={6} md={3}>
      <Typography
        variant="h6"
        sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}
      >
        Mall Location
      </Typography>

      {/* Direct 1:1 Square Map */}
      <Box
        sx={{
          width: { md: "100%", xs: "100%" },
          ml: { md: "20%", xs: "5%" },
          aspectRatio: "1 / 1", // square ratio
          borderRadius: 0,
          overflow: "hidden",
        }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.067926109937!2d77.60810627506052!3d12.9716063873487!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167f6b43b9cf%3A0x3b1e9a0d3f0b5ff5!2sGaruda%20Mall!5e0!3m2!1sen!2sin!4v1695800000000!5m2!1sen!2sin"
          width={{ md: "100%", xs: "100%" }}
          height="60%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </Box>
    </Grid>
  </Grid>
</Box>


        </Grid>

        {/* Divider */}
        <Box sx={{ borderTop: "1px solid #e0e0e0", my: 0 }} />

        {/* Bottom Row */}
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid item>
            <Typography variant="body2" color="text.secondary">
              © 2025 Garuda Mall. All rights reserved.
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="body2" color="text.secondary">
              Garuda Mall Developers
            </Typography>
          </Grid>
        </Grid>
        
      </Container>

      
    </Box>
  );
}
