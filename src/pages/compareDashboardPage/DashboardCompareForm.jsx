import React, { useState } from "react";
import { Box, Card, Typography, CircularProgress } from "@mui/material";
import RadioSelector from "../../components/RadioSelector/RadioSelector";
import DashboardInput from "../../components/DashboardInput/DashboardInput";
import ActionButtons from "../../components/ActionButtons/ActionButtons";
import LogoHeader from "../../components/LoagoHeader/LogoHeader";
import Header from "../../components/Header/Header";
import { useNavigate } from "react-router-dom";
import { CompareFormOptions } from "./CompareFormOptions";
import {
  dashboardComparisons,
  dataflowComparisons,
} from "../../api/dashboardComparisonsApi";

export default function DashboardCompareForm() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(
    CompareFormOptions.Dashboard
  );
  const [oldURL, setOldURL] = useState("");
  const [newURL, setNewURL] = useState("");
  const [oldURLError, setOldURLError] = useState("");
  const [newURLError, setNewURLError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClear = () => {
    setOldURL("");
    setNewURL("");
    setOldURLError("");
    setNewURLError("");
  };

  const isValidURL = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const validate = () => {
    let isValid = true;

    // Check Dashboard 1
    if (!oldURL.trim()) {
      setOldURLError("Dashboard 1 cannot be empty");
      isValid = false;
    } else if (!isValidURL(oldURL)) {
      setOldURLError("Dashboard 1 must be a valid URL");
      isValid = false;
    } else {
      setOldURLError("");
    }

    // Check Dashboard 2
    if (!newURL.trim()) {
      setNewURLError("Dashboard 2 cannot be empty");
      isValid = false;
    } else if (!isValidURL(newURL)) {
      setNewURLError("Dashboard 2 must be a valid URL");
      isValid = false;
    } else {
      setNewURLError("");
    }

    // Check both URLs are different
    if (oldURL.trim() && newURL.trim() && oldURL.trim() === newURL.trim()) {
      setOldURLError("Both URLs must be different");
      setNewURLError("Both URLs must be different");
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const requestBody = {
      dataflow_url_1: oldURL,
      dataflow_url_2: newURL,
    };

    try {
      let response;
      switch (selectedOption) {
        case CompareFormOptions.Dashboard:
          response = await dashboardComparisons(oldURL, newURL);
          break;
        case CompareFormOptions.Dataflow:
          response = await dataflowComparisons(oldURL, newURL);
          break;
      }
      const requestData = {
        request_id: response.data.request_id,
        category: selectedOption,
      };
      navigate("/result", { state: requestData });
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again later, or log out and log in again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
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
          mb: 3,
        }}
      >
        <Card
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            p: 4,
            borderRadius: 3,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <LogoHeader />
          <RadioSelector
            selected={selectedOption}
            onChange={setSelectedOption}
          />
          <DashboardInput
            text1={oldURL}
            text2={newURL}
            setText1={setOldURL}
            setText2={setNewURL}
            selectedRadio={selectedOption}
            text1Error={oldURLError}
            text2Error={newURLError}
          />
          <ActionButtons onSubmit={handleSubmit} onClear={handleClear} />

          {loading && (
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(255, 255, 255, 0.7)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 3,
                zIndex: 10,
              }}
            >
              <CircularProgress />
              <Typography mt={2}></Typography>
            </Box>
          )}
        </Card>
      </Box>
    </Box>
  );
}
