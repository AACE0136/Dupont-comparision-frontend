import { Box, Typography, CircularProgress } from "@mui/material";
import Loader from "./Loader";

export default function CenterLoader({ loadingText }) {
  return (
    <Box
      sx={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
      }}
    >
      <Loader />
    </Box>
  );
}
