import { useState } from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { reportStatus } from "../../enums";

import { getDataflowExports, getDashboardExports} from "../../api/dashboardComparisonsApi"

export default function SectionTitle({ title, category, requestId, score }) {
  const [reportLoading, setReportLoading] = useState(false);
  const navigate = useNavigate();

  const handleCompareAnother = () => {
    navigate("/main");
  };

  const handleExportReport = async () => {
    try {
      setReportLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      const response = category == "Dataflow" ? 
      await getDataflowExports(requestId) : await getDashboardExports(requestId); 
      setReportLoading(false);
      const { status, download_url } = response.data;
      // switch case to handle report status
      switch(status) {
        case reportStatus.PROCESSING: 
          alert("Still processing");
          break;
        case reportStatus.WAITINGFORVISUALLAYOUTRESULT:
          alert("Still waiting for visual layout changes. Please try again after visual layout comparisons are loaded");
          break;
        case reportStatus.VISUALLAYOUTFAILED:
          alert("Visual layout comparisons failed. Please try again");
          break;
        case reportStatus.COMPLETED:
          try {
            if(download_url) {
              window.open(
              download_url,
              "_blank"
              );
            }
            else {
              alert("Download url missing. Please try again");
            }
          } catch (error) {
            console.error("Download failed:", error);
            alert("Download failed");
          }
          break;
        case reportStatus.FAILED:
          alert("Something failed. Please try again");
          break;
        default:
          alert("Something failed. Please try again");
          break;
      }
    }
    catch(err) {
      alert("Something failed. Please try again");
    }
  };

  return (
    <Box mb={1} display="flex" alignItems="center">
      <Typography
        variant="Subtitle"
        align="left"
        sx={{
          fontFamily: "Body, sans-serif",
          fontStyle: "italic",
          fontWeight: "regular",
          fontSize: 25,
        }}
      >
        {title}
      </Typography>

      <Box ml="auto" display="flex" gap={1}>
        <Button
          variant="outlined"
          sx={{
            color: "#E51E25",
            borderColor: "#E51E25",
            fontFamily: "Body, sans-serif",
            fontStyle: "italic",
            "&:hover": { backgroundColor: "#ffe6e7", borderColor: "#E51E25" },
            "&.MuiButton-loading": {
              color: "#E51E25",
              borderColor: "#E51E25",
              fontFamily: "Body, sans-serif",
              fontStyle: "italic",
            }
          }}
          disabled={reportLoading}
          loading={reportLoading}
          loadingPosition="end"
          onClick={handleExportReport}
        >
          Export Report
        </Button>

        <Button
          variant="contained"
          onClick={handleCompareAnother}
          sx={{
            backgroundColor: "#E51E25",
            color: "#fff",
            fontFamily: "Body, sans-serif",
            fontStyle: "italic",
            "&:hover": { backgroundColor: "#c1181d" },
          }}
        >
          Compare Another
        </Button>
      </Box>
    </Box>
  );
}
