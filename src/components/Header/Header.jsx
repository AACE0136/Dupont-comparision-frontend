import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg"; // update path if needed
import { logout } from "../../api/auth";

export default function Header() {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleMenuClose();
    try {
      const response = await logout(localStorage.getItem("access_token"));
    } catch (error) {} 
    localStorage.clear();
    sessionStorage.clear();
    navigate("/login", { replace: true });
  };

  return (
    <AppBar position="static" color="default" elevation={0}>
      <Toolbar>
        <Box display="flex" alignItems="center" gap={1}>
          <img src={logo} alt="Logo" height={32} />
          <Typography variant="h5" sx={{ fontWeight: "bold", color: "gray" }}>
            |
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "Lato, sans-serif",
              fontWeight: 900,
              fontStyle: "italic",
            }}
          >
            PBI Comparison Tool
          </Typography>
        </Box>

        {/* Avatar with Logout Menu */}
        <Box sx={{ ml: "auto" }}>
          <IconButton onClick={handleAvatarClick}>
            <Avatar alt={localStorage.getItem("name" || "")} src="/profile.png" />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
