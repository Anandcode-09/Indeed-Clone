import React from "react";
import { Box, Grid, Typography, Link, Divider, IconButton } from "@mui/material";
import { Facebook, Twitter, Instagram, YouTube } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box sx={{ bgcolor: "#1c1c1c", color: "#ccc", mt: 10, pt: 8, pb: 4 }}>
      <Grid container spacing={6} justifyContent="center" sx={{ maxWidth: "1200px", mx: "auto" }}>
        
        {/* Job Categories */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" gutterBottom color="white" fontWeight="bold">
            Job Categories
          </Typography>
          {["Software Development", "Marketing", "Design", "Sales"].map((item) => (
            <Link 
              key={item} 
              href="#" 
              underline="hover" 
              sx={{ display: "block", color: "#aaa", "&:hover": { color: "#fff" }, mb: 1 }}
            >
              {item}
            </Link>
          ))}
        </Grid>

        {/* Company */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" gutterBottom color="white" fontWeight="bold">
            Company
          </Typography>
          {["About Us", "Careers", "Press", "Blog"].map((item) => (
            <Link 
              key={item} 
              href="#" 
              underline="hover" 
              sx={{ display: "block", color: "#aaa", "&:hover": { color: "#fff" }, mb: 1 }}
            >
              {item}
            </Link>
          ))}
        </Grid>

        {/* Resources */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" gutterBottom color="white" fontWeight="bold">
            Resources
          </Typography>
          {["Help Center", "Guides", "Terms of Service", "Privacy Policy"].map((item) => (
            <Link 
              key={item} 
              href="#" 
              underline="hover" 
              sx={{ display: "block", color: "#aaa", "&:hover": { color: "#fff" }, mb: 1 }}
            >
              {item}
            </Link>
          ))}
        </Grid>

        {/* Follow Us */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" gutterBottom color="white" fontWeight="bold">
            Follow Us
          </Typography>
          <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
            <IconButton href="#" sx={{ color: "#aaa", "&:hover": { color: "#3b5998" } }}>
              <Facebook />
            </IconButton>
            <IconButton href="#" sx={{ color: "#aaa", "&:hover": { color: "#1da1f2" } }}>
              <Twitter />
            </IconButton>
            <IconButton href="#" sx={{ color: "#aaa", "&:hover": { color: "#e4405f" } }}>
              <Instagram />
            </IconButton>
            <IconButton href="#" sx={{ color: "#aaa", "&:hover": { color: "#ff0000" } }}>
              <YouTube />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      {/* Divider */}
      <Divider sx={{ bgcolor: "#444", my: 4 }} />

      {/* Copyright */}
      <Typography variant="body2" align="center" color="gray">
        © {new Date().getFullYear()} Indeed Clone. All rights reserved.
      </Typography>
    </Box>
  );
}
