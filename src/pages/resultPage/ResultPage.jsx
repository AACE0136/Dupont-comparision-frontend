import React, { useState, useEffect, useCallback } from "react";
import { Box, Card } from "@mui/material";
import { useLocation } from "react-router-dom";
import Header from "../../components/Header/Header";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import TabBar from "../../components/TabBar/TabBar";
import JsonCompareBlock from "../../components/JsonCompareBlock/JsonCompareBlock";
import JsonDiffViewer from "../JsonViewer/JsonDiffViewer";
import TestJson from "./TestJson.json";
import DashboardNameHeader from "./DashboardNameHeader";
import NoData from "./NoData";
import {
  dashboardApiMap,
  dataflowApiMap,
  getDasahboardScores,
  getDataflowScores,
} from "../../api/dashboardComparisonsApi";
import { APIRquest } from "../../api/APIRquest";
import Loader from "../../components/Loader/Loader";
import CenterLoader from "../../components/Loader/CenterLoader";
import { DashboardTabItems } from "../../components/TopBar/DashboardTabItems";
import { DataFlowTabItems } from "../../components/TopBar/DataflowTabItems";
import { CompareFormOptions } from "../compareDashboardPage/CompareFormOptions";
import { useNavigate } from "react-router-dom";

function ResultPage() {
   const location = useLocation();
  const navigate = useNavigate();
  const stateData = location.state || null;

  // If no state, redirect
  useEffect(() => {
    if (!stateData) {
      navigate("/main");
    }
  }, [stateData, navigate]);

  // Prevent accessing null before redirect finishes
  if (!stateData) return null;

  const category = stateData.category;
  const id = stateData.request_id;
  const [reloadScore, setReloadScore] = useState(0);

  const [selectedTab, setSelectedTab] = useState(() => {
    switch (category) {
      case CompareFormOptions.Dashboard:
        return DashboardTabItems.Summary;
      case CompareFormOptions.Dataflow:
        return DataFlowTabItems.Summary;
    }
  });

  const [apiFunc, setApiFunc] = useState(() => {
    switch (category) {
      case CompareFormOptions.Dashboard:
        return () => dashboardApiMap[DashboardTabItems.Summary](id);
      case CompareFormOptions.Dataflow:
        return () => dataflowApiMap[DataFlowTabItems.Summary](id);
    }
  });

  const { data, loading, error } = APIRquest(apiFunc, [apiFunc]);

  const {
    data: score,
    loading: scoreLoader,
    error: scoreError,
  } = APIRquest(() => {
    switch (category) {
      case CompareFormOptions.Dashboard:
        return getDasahboardScores(id);
      case CompareFormOptions.Dataflow:
        return getDataflowScores(id);
    }
  }, [reloadScore, id, category]);

  useEffect(() => {
    console.log("Loading:", loading);
    console.log("Data:", data);
    console.log("Error:", error);
  }, [data, loading, error]);

  useEffect(() => {
    console.log("scoreLoader:", scoreLoader);
    console.log("score:", score);
    console.log("scoreError:", scoreError);
  }, [score, scoreLoader, scoreError]);

  const handleTabChange = useCallback(
    (tab) => {
      let selectedApi;
      switch (category) {
        case CompareFormOptions.Dashboard:
          selectedApi = dashboardApiMap[tab];
          break;
        case CompareFormOptions.Dataflow:
          selectedApi = dataflowApiMap[tab];
          break;
      }
      if (selectedApi) {
        setApiFunc(() => () => selectedApi(id));
      }
      setSelectedTab(tab);
    },
    [id]
  );

  const safeParse = (json) => {
    if (typeof json === "string") {
      try {
        console.error("Success to parse JSON:", json);
        return JSON.parse(json);
      } catch (e) {
        console.error("Failed to parse JSON:", e);
        return {};
      }
    }
    return json;
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#f5f5f5",
      }}
    >
      <Header />
      <Box
        sx={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          ml: 3,
          mr: 3,
          mb: 1,
        }}
      >
        <Card
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            p: 2,
            borderRadius: 3,
            minHeight: 0,
            maxHeight: "80vh"
          }}
        >
          <SectionTitle title={category} category={category} requestId={id} />
          {!score ? (
            ""
          ) : (
            <div>
              <TabBar
                category={category}
                selectedTab={selectedTab}
                scoreData={score.data}
                onTabChange={handleTabChange}
                requestId={id}
              />
            </div>
          )}
          <Box sx={{ flex: 1, minHeight: 0 }}>
            {loading ? (
              <CenterLoader />
            ) : data == null || score == null ? (
              <NoData />
            ) : selectedTab == DashboardTabItems.VisualLayout ? (
              data?.data?.status == "waiting for visual layout result" ? (
                <CenterLoader />
              ) : (
                <JsonCompareBlock
                  data={safeParse(data)}
                  selectedTab={selectedTab}
                  category={category}
                  id={id}
                  dashboardName1={score.data.dashboard_name_1}
                  workspaceName1={score.data.workspace_name_1}
                  dashboardName2={score.data.dashboard_name_2}
                  workspaceName2={score.data.workspace_name_2}
                />
              )
            ) : (
              <JsonCompareBlock
                data={safeParse(data)}
                selectedTab={selectedTab}
                category={category}
                id={id}
                dashboardName1={score.data.dashboard_name_1}
                workspaceName1={score.data.workspace_name_1}
                dashboardName2={score.data.dashboard_name_2}
                workspaceName2={score.data.workspace_name_2}
              />
            )}
          </Box>
        </Card>
      </Box>
    </Box>
  );
}

export default ResultPage;
