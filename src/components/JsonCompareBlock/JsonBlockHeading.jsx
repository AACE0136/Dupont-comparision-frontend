import { Box, Grid, Typography } from "@mui/material";
import JsonBox from "../JsonBox/JsonBox";

export default function JsonBlockHeading({ dashboardName, workspaceName, workspaceNameBg, workspaceNamFontColor}) {
  return (
    <div>
      <Box sx={{ display: "flex", width: "100%", mb: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            padding: 0,
          }}
        >
          <Typography
            noWrap
            sx={{
              fontFamily: "Body, sans-serif",
              fontWeight: "bold",
              maxWidth: "100%",
              color:"#1E1E1E",
              fontSize:12
            }}
          >
            {dashboardName}
          </Typography>
        </Box>
      </Box>
    </div>
  );
}
