import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Slider,
  Box,
  IconButton,
  Typography,
  Chip,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

import "./SummaryPage.css";
import {
  getDashboardSummary,
  getDataflowSummary,
} from "../../../api/dashboardComparisonsApi";
import DashboardLinkHeader from "../DashboardLinkHeader";

export default function SummaryPage({ category, id }) {
  const [summaryData, setSummaryData] = useState([]);
  const [openRows, setOpenRows] = useState({});
  const [workspaceDetails, setWorkspaceDetails] = useState({});

  useEffect(() => {
    const getSummary = async () => {
      const response =
        category === "Dashboard"
          ? await getDashboardSummary(id)
          : await getDataflowSummary(id);
      setSummaryData(response?.data?.summary || []);
      setWorkspaceDetails(response?.data?.details || {});
    };
    getSummary();
  }, []);

  const handleToggle = (index) => {
    setOpenRows((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const categoryTag = (row) => {
    const getColor = (modified, json1, json2) => {
      if (modified === null) return "#000011"; // black for null
      if (modified === 0 && json1 === 0 && json2 === 0) {
        return "#006600"; // standard green
      }
      if (modified > 0 && json1 === 0 && json2 === 0) {
        return "#44d144ff"; // lighter green
      }
      if (modified === 0 && json1 > 0 && json2 === 0) {
        return "#86da86ff"; // soft green
      }
      if (modified === 0 && json1 === 0 && json2 > 0) {
        return "#006600"; // medium green
      }
      if (modified > 0 && json1 > 0 && json2 > 0) {
        return "#00cc00"; // vibrant green
      }
      if (modified > 0 && json1 === 0 && json2 > 0) {
        return "#4db84d"; // olive green
      }
      if (modified > 0 && json1 > 0 && json2 === 0) {
        return "#66b266"; // pastel green
      }
      return "#006600"; // fallback green
    };
    const color = getColor(row.modified_count, row.json1only, row.json2only);
    return (
      <Box
        component="section"
        sx={{
          p: 1,
          backgroundColor: `${color}22`,
          padding: "4px 8px",
          borderRadius: "4px",
          width: "max-content",
        }}
      >
        <Typography
          component="div"
          sx={{ color: color, fontWeight: "bold", fontSize: 12 }}
        >
          {row.category}
        </Typography>
      </Box>
    );
  };

  const similarityScore = (row) => {
    const getChipData = (score) => {
      if (score < 40) {
        return { label: "Low", color: "error" };
      } else if (score < 70) {
        return { label: "Medium", color: "warning" };
      } else {
        return { label: "High", color: "success" };
      }
    };
    return (
      <Box display="flex" alignItems="center" gap={1}>
        {row.category === "Visual Layout" ? (
          row.similarity_score != null ? (
            (() => {
              const { label, color } = getChipData(row.similarity_score);
              return <Chip label={label} color={color} size="small" />;
            })()
          ) : null
        ) : (
          <>
            <Slider
              className="similarity-score"
              defaultValue={row.similarity_score}
              aria-label="Default"
              valueLabelDisplay="auto"
              disabled
            />
            {row.similarity_score}%
          </>
        )}
      </Box>
    );
  };

  return (
    <div>
      <DashboardLinkHeader
        category={category}
        workspaceDetails={workspaceDetails}
      />
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Typography
          variant="subtitle2"
          component="div"
          sx={{ fontWeight: 600, color: "gray" }}
        >
          {`Request Id: ${workspaceDetails.request_no}`}
        </Typography>
      </Box>
      <TableContainer
        component={Paper}
        sx={{ maxHeight: 400, overflow: "auto" }}
      >
        <Table stickyHeader aria-label="sticky table">
          <TableHead className="summary-table-header">
            <TableRow>
              <TableCell></TableCell>
              <TableCell>Element Category</TableCell>
              <TableCell>Element Subcategory</TableCell>
              <TableCell>#Elements</TableCell>
              <TableCell>Absent in DB1</TableCell>
              <TableCell>Absent in DB2</TableCell>
              <TableCell>Similar</TableCell>
              <TableCell>Dissimilar</TableCell>
              <TableCell>Similarity Score</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {summaryData.map((row, index) => (
              <React.Fragment key={index}>
                {/* Main Category Row */}
                <TableRow
                  hover
                  onClick={() => row.sub_category && handleToggle(index)}
                  style={{ cursor: row.sub_category ? "pointer" : "default" }}
                >
                  <TableCell>
                    {row.sub_category ? (
                      <IconButton size="small">
                        {openRows[index] ? (
                          <KeyboardArrowUp />
                        ) : (
                          <KeyboardArrowDown />
                        )}
                      </IconButton>
                    ) : null}
                  </TableCell>
                  <TableCell>{categoryTag(row)}</TableCell>
                  <TableCell></TableCell>
                  <TableCell>{row.total_count}</TableCell>
                  <TableCell>{row.json2only}</TableCell>
                  <TableCell>{row.json1only}</TableCell>
                  <TableCell>{row.similarity}</TableCell>
                  <TableCell>{row.modified_count}</TableCell>
                  <TableCell>{similarityScore(row)}</TableCell>
                </TableRow>

                {row.sub_category &&
                  openRows[index] &&
                  row.sub_category.map((sub, subIndex) => (
                    <TableRow key={subIndex} colSpan={10}>
                      <TableCell></TableCell>
                      <TableCell></TableCell>
                      <TableCell>{categoryTag(sub)}</TableCell>
                      <TableCell>{sub.total_count}</TableCell>
                      <TableCell>{sub.json2only}</TableCell>
                      <TableCell>{sub.json1only}</TableCell>
                      <TableCell>{sub.similarity}</TableCell>
                      <TableCell>{sub.modified_count}</TableCell>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Slider
                            className="similarity-score"
                            defaultValue={sub.similarity_score}
                            aria-label="Default"
                            valueLabelDisplay="auto"
                            disabled
                          />
                          {sub.similarity_score}%
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
