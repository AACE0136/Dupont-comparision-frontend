import React, { useState } from "react";
import {
  Chip,
  CircularProgress,
  IconButton,
  Popover,
  Typography,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { CompareFormOptions } from "../../pages/compareDashboardPage/CompareFormOptions";

export default function SimilarityChip({
  category,
  score
}) {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleInfoClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <Chip
        color="success"
        sx={{
          fontFamily: "Body, sans-serif",
          backgroundColor: "#13A10E",
          fontStyle: "italic",
          color: "white",
          "& .MuiChip-label": {
            display: "flex",
            alignItems: "center",
            gap: "4px",
          },
        }}
        label={
          <span>
            Overall Similarity:{" "}
            <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
              {score}
            </span>
            {category === CompareFormOptions.Dashboard ? (
              <IconButton
                size="small"
                onClick={handleInfoClick}
                sx={{ ml: 0.5, color: "white" }}
              >
                <InfoOutlinedIcon fontSize="small" />
              </IconButton>
            ) : (
              ""
            )}
          </span>
        }
      />

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
      >
        <Typography sx={{ p: 2, maxWidth: 250 }}>
          <strong>Overall Similarity</strong> represents how closely two reports match based on their M Query, Data Model, DAX Query, and Parameters.
        </Typography>
      </Popover>
    </>
  );
}
