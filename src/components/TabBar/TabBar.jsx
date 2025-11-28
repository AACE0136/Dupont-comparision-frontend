import {
  Tabs,
  Tab,
  Box,
  Typography,
  Chip,
  CircularProgress,
} from "@mui/material";
import { useState, useEffect } from "react";
import { DashboardTabItems } from "../TopBar/DashboardTabItems";
import { DataFlowTabItems } from "../TopBar/DataflowTabItems";
import { CompareFormOptions } from "../../pages/compareDashboardPage/CompareFormOptions";
import {
  dashboardApiMap,
  dataflowApiMap,
  getDasahboardScores,
  getDasahboardStatus,
  getDataflowScores,
} from "../../api/dashboardComparisonsApi";
import { APIRquest } from "../../api/APIRquest";
import SimilarityChip from "./SimilarityChip";

export default function TabBar({
  category,
  selectedTab,
  scoreData,
  onTabChange,
  requestId,
}) {
  console.log("selectedTab =", { selectedTab });

  const [status, setStatus] = useState("");
  const [visualLayoutProcessing, setVisualLayoutProcessing] = useState(false);
  const [score, setScore] = useState(scoreData);
  const tabCategoryMap = {
    [CompareFormOptions.Dashboard]: [
      { name: DashboardTabItems.Summary },
      { name: DashboardTabItems.FilterModified },
      { name: DashboardTabItems.MQuery, score: score.m_query_changes },
      { name: DashboardTabItems.DataModel, score: score.data_model_changes },
      { name: DashboardTabItems.DaxQuery, score: score.dax_changes },
      { name: DashboardTabItems.Parameters, score: score.parameter_changes },
      { name: DashboardTabItems.VisualLayout, score: score.visual_changes },
    ],
    [CompareFormOptions.Dataflow]: [
      { name: DataFlowTabItems.Summary },
      { name: DataFlowTabItems.FilterModified },
      { name: DataFlowTabItems.DataModel, score: score.data_model_changes },
      { name: DataFlowTabItems.MQuery, score: score.m_query_changes },
      { name: DataFlowTabItems.Parameter, score: score.parameter_changes },
    ],
  };

  const tabItems = tabCategoryMap[category];

  const selectedIndex = tabItems.findIndex((tab) => tab.name === selectedTab);

  const [currentIndex, setCurrentIndex] = useState(selectedIndex);

  const handleChange = (event, newIndex) => {
    setCurrentIndex(newIndex);
    const selectedTabLabel = tabItems[newIndex].name;
    if (onTabChange) {
      selectedTab = selectedTabLabel;
      onTabChange(selectedTabLabel);
    }
  };

  useEffect(() => {
    if (category === CompareFormOptions.Dashboard) {
      if (status !== "completed") {
        setVisualLayoutProcessing(true);
        let intervalId;
        const pollVisualLayout = async () => {
          try {
            const statusResponse = await getDasahboardStatus(requestId);
            if (statusResponse?.status === 200) {
              if (statusResponse.data.data.status === "completed") {
                const scoreResponse = await getDasahboardScores(requestId);
                if (scoreResponse?.status === 200) {
                  setScore(scoreResponse.data.data);
                  if (selectedTab == DashboardTabItems.VisualLayout) {
                    onTabChange(selectedTab);
                  }
                }
                clearInterval(intervalId);
                setVisualLayoutProcessing(false);
                setStatus("completed");
              }
            }
          } catch (err) {
            console.error("❌ Error in polling Status API:", err);
          }
        };

        // Start polling immediately + every 30s
        pollVisualLayout();
        intervalId = setInterval(pollVisualLayout, 30000);

        // 🧹 cleanup: stop polling if leaving page OR unmount
        return () => {
          if (intervalId) {
            clearInterval(intervalId);
          }
        };
      }
    }
  }, [selectedTab, requestId]);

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
          <Tab
            key={tab.name}
            label={
              [
                DashboardTabItems.Summary,
                DataFlowTabItems.Summary,
                DataFlowTabItems.FilterModified,
                DashboardTabItems.FilterModified,
              ].includes(tab.name)
                ? `${tab.name}`
                : tab.name === DashboardTabItems.VisualLayout &&
                  tab.score === -1
                ? `${tab.name}`
                : `${tab.name}  ${tab.score}`
            }
          />
        ))}
      </Tabs>

      <Box ml="auto" display="flex" gap={1}>
        <SimilarityChip
          category={category}
          score={score.overall_similarity_score}
        ></SimilarityChip>
      </Box>
    </Box>
  );
}
