"use client";

import { Box, Container, Grid, Typography, TextField, Button, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import TwitterIcon from "@mui/icons-material/Twitter"; // for X

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "white",
        color: "black",
        borderTop: "1px solid #e0e0e0",
        mt: 4,
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        {/* Top Row */}
        <Grid container spacing={4} justifyContent="space-between" alignItems="flex-start">
          {/* Social Media */}
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              FOLLOW US
            </Typography>
            <Box>
              <IconButton color="inherit"><FacebookIcon /></IconButton>
              <IconButton color="inherit"><TwitterIcon /></IconButton>
              <IconButton color="inherit"><YouTubeIcon /></IconButton>
              <IconButton color="inherit"><InstagramIcon /></IconButton>
            </Box>
          </Grid>

          

          {/* Logo Section */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: { xs: "center", md: "flex-start" } }}>
              <img
                src="/garuda-logo-nobg.png"   // replace with your actual logo path
                alt="Company Logo"
                style={{ maxWidth: "160px", height: "auto" }}
              />
            </Box>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box sx={{ borderTop: "1px solid #e0e0e0", my: 4 }} />

        {/* Middle Links */}
        <Grid container spacing={{ xs: 4, md: 12 }}>
          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              VISITOR INFORMATION
            </Typography>
            <Typography variant="body2">Services</Typography>
            <Typography variant="body2">Mall Map</Typography>
            <Typography variant="body2">Shops</Typography>
            <Typography variant="body2">Dining</Typography>
            <Typography variant="body2">Events</Typography>
          </Grid>

          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              ABOUT US
            </Typography>
            <Typography variant="body2">About Garuda Mall</Typography>
          </Grid>

          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              MORE
            </Typography>
            <Typography variant="body2">DINING</Typography>
            <Typography variant="body2">Bookings</Typography>
            <Typography variant="body2">Privacy Policy</Typography>
            <Typography variant="body2">Terms and Conditions</Typography>
            <Typography variant="body2">Parking FAQs</Typography>
          </Grid>

          <Grid item xs={6} md={3}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              CONTACT US
            </Typography>
            <Typography variant="body2">BANGALORE: GARUDA MALL</Typography>
            <Typography variant="body2">enquiry@garudamall.com</Typography>
          </Grid>
        </Grid>

        {/* Divider */}
        <Box sx={{ borderTop: "1px solid #e0e0e0", my: 4 }} />

        {/* Bottom Row */}
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid item>
            <Typography variant="body2" color="text.secondary">
              © 2025 Garuda Mall. All rights reserved.
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="body2" color="text.secondary">
              garuda Mall Developers
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
