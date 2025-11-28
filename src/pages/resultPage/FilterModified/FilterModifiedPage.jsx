import React, { useEffect, useState } from "react";
import {
  getDataflowFilterModifiedChanges,
  getDashboardFilterModifiedChanges,
} from "../../../api/dashboardComparisonsApi";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CompareFormOptions } from "../../../pages/compareDashboardPage/CompareFormOptions";
import DashboardLinkHeader from "../DashboardLinkHeader";
import { JsonStatus } from "../../../components/JsonCompareBlock/JsonStatus";
import JsonBox from "../../../components/JsonBox/JsonBox";
import SegmentButtons from "./FilterSubCategory";
import FilterSubCategory from "./FilterSubCategory";
import RenderJsonItems from "../RenderJsonItems";

export default function FilterModifiedPage({
  category,
  id,
  multiple = false,
  defaultOpen = [],
}) {
  const [summaryData, setSummaryData] = useState([]);
  const [workspaceDetails, setWorkspaceDetails] = useState({});
  const [openIds, setOpenIds] = useState(() => defaultOpen);

  useEffect(() => {
    const getFilterModifiedChanges = async () => {
      const response =
        category === CompareFormOptions.Dashboard
          ? await getDashboardFilterModifiedChanges(id)
          : await getDataflowFilterModifiedChanges(id);
      setSummaryData(response?.data?.summary || []);
      setWorkspaceDetails(response?.data?.details || {});
    };
    getFilterModifiedChanges();
  }, []);

  const handleChange = (id) => (event, isExpanded) => {
    setOpenIds((prev) => {
      let newOpen;
      if (multiple) {
        newOpen = isExpanded ? [...prev, id] : prev.filter((x) => x !== id);
      } else {
        newOpen = isExpanded ? [id] : [];
      }
      return newOpen;
    });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Header stays at top */}
      <DashboardLinkHeader
        category={category}
        workspaceDetails={workspaceDetails}
      />

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "8px 2px" }}>
        {summaryData.map((item) => (
          <Accordion
            key={item.name}
            expanded={openIds.includes(item.name)}
            onChange={handleChange(item.name)}
            sx={{ borderRadius: 2, mb: 1, overflow: "hidden" }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                flexDirection: "row-reverse",
                "& .MuiAccordionSummary-expandIconWrapper": { mr: 1 },
              }}
            >
              <Typography sx={{ fontSize: "0.9rem" }}>{item.name}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              {item.sub_category ? (
                <FilterSubCategory
                  options={item.sub_category}
                />
              ) : (
                <RenderJsonItems jsonData={item.data}></RenderJsonItems>
              )}
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </div>
  );
}
