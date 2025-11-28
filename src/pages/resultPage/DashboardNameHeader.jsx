import { Box, Grid, Typography } from "@mui/material";
import JsonBlockHeading from "../../components/JsonCompareBlock/JsonBlockheading";



export default function DashboardNameHeader({
  category,
  dashboardName1,
  workspaceName1,
  dashboardName2,
  workspaceName2
}) {  
  return (
    <div>
      <Box sx={{ display: "flex", width: "100%",mt: 2, gap: 5 }}>
        <Box sx={{ padding: 0, flex: 1 }}>
          <Typography sx={{ textAlign: "left", fontWeight: "light", fontSize: "0.7rem", color: 'gray'}}>{category} #1</Typography>
          <JsonBlockHeading
            dashboardName={dashboardName1}
            workspaceName={workspaceName1}
            workspaceNameBg= "86C286"
            workspaceNamFontColor = "004C3A"
          ></JsonBlockHeading>
        </Box>
        <Box sx={{ padding: 0, flex: 1,}}>
        <Typography sx={{ textAlign: "left", fontWeight: "light", fontSize: "0.7rem", color: 'gray'}}>{category} #2</Typography>
          <JsonBlockHeading
            dashboardName={dashboardName2}
            workspaceName={workspaceName2}
            workspaceNameBg= "E09E4F"
            workspaceNamFontColor = "1E1E1E"
          ></JsonBlockHeading>
        </Box>
      </Box>
    </div>
  );
}