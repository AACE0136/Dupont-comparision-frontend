import { Tabs, Tab, Box, Typography, Chip } from "@mui/material";
import { useState } from "react";

export default function InnerTabBar({ tabItems = [], selectedIndex = 0, onTabChange }) {
  const [currentIndex, setCurrentIndex] = useState(selectedIndex);

  const handleChange = (event, newIndex) => {
    setCurrentIndex(newIndex);
    const selectedTabLabel = tabItems[newIndex];
    if (onTabChange) {
      onTabChange(selectedTabLabel);
    }
  };

  return (
    <Box mb={2} display="flex" alignItems="center" gap={2}>
      <Tabs
        value={currentIndex}
        onChange={handleChange}
        textColor="error"
        indicatorColor="error"
        sx={{
          minHeight: "auto",
          "& .MuiTab-root": {
            textTransform: "none",
            minHeight: "auto",
            fontStyle: "italic",
            color: "gray",
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            fontFamily: "Body, sans-serif",
          },
          "& .Mui-selected": {
            color: "#fff",
            backgroundColor: "#E51E25",
          },
          "& .MuiTab-root:not(.Mui-selected)": {
            borderBottom: "0.5px solid #d32f2f",
          },
        }}
      >
        {tabItems.map((tab) => (
          <Tab key={tab} label={tab} />
        ))}
      </Tabs>
    </Box>
  );
}
