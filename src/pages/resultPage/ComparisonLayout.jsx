import { TabName } from "../../components/TopBar/TabName";
import JsonCompareBlock from "../../components/JsonCompareBlock/JsonCompareBlock";
import { Typography, Box, Card, CardContent } from "@mui/material";
import MismatchFinder from "./MismatchFinder";

export default function ComparisonLayout({
  data,
  selectedTab,
  dashboardName1,
  workspaceName1,
  dashboardName2,
  workspaceName2,
}) {
  const renderContent = () => {
    switch (selectedTab) {
      case TabName.VisualLayout:
        return <div>Visual Layout</div>;
      case TabName.MQuery:
        return (
          <JsonCompareBlock
            dashboardName1={dashboardName1}
            workspaceName1={workspaceName1}
            dashboardName2={dashboardName2}
            workspaceName2={workspaceName2}
            data={data.data}
            selectedTab={selectedTab}
          />
        );
      case TabName.DataModel:
        return (
         <JsonCompareBlock
            dashboardName1={dashboardName1}
            workspaceName1={workspaceName1}
            dashboardName2={dashboardName2}
            workspaceName2={workspaceName2}
            data={data.data}
            selectedTab={selectedTab}
          />
        );
      case TabName.DaxQuery:
        return (
          <JsonCompareBlock
            dashboardName1={dashboardName1}
            workspaceName1={workspaceName1}
            dashboardName2={dashboardName2}
            workspaceName2={workspaceName2}
            data={data.data}
            selectedTab={selectedTab}
          />
        );
    }
  };

  return (
    <Box
      sx={{
        height: "100%", // required for child scroll to work
        overflow: "hidden", // disable scroll on layout
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          flex: 1,
          overflow: "hidden", // prevent this box from scrolling
        }}
      >
        {renderContent()}
      </Box>
    </Box>
  );
}
