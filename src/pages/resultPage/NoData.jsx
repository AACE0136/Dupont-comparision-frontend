import { Box, Typography, CircularProgress } from "@mui/material";

export default function NoData() {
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
      <Box display="flex" flexDirection="column" alignItems="center">
      <Typography mt={2}>No Data Available</Typography>
    </Box>
    </Box>
  );
}
