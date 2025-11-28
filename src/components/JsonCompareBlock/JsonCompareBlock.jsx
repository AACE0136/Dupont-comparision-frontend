import { Box, Grid, Typography } from "@mui/material";
import JsonBox from "../JsonBox/JsonBox";
import JsonBlockHeading from "./JsonBlockheading";
import { JsonStatus } from "./JsonStatus";
import React, { useRef, useState, useEffect, useCallback } from "react";
import MismatchFinder from "../../pages/resultPage/MismatchFinder";
import DashboardNameHeader from "../../pages/resultPage/DashboardNameHeader";
import { DashboardTabItems } from "../TopBar/DashboardTabItems";
import { DataModelTabName } from "../TabBar/DataModelTabName";
import InnerTabBar from "../TabBar/InnerTabBar";
import { ParametersTabsItems } from "../TabBar/ParametersTabItems";
import TestJson from "../../pages/resultPage/TestJson.json";
import { CompareFormOptions } from "../../pages/compareDashboardPage/CompareFormOptions";
import { DataFlowTabItems } from "../TopBar/DataflowTabItems";
import VisualLayoutPage from "../../pages/resultPage/VisualLayoutPage";
import SummaryPage from "../../pages/resultPage/Summary/SummaryPage";
import FilterModifiedPage from "../../pages/resultPage/FilterModified/FilterModifiedPage";
export default function JsonCompareBlock({
  category,
  data,
  selectedTab,
  id,
  dashboardName1,
  workspaceName1,
  dashboardName2,
  workspaceName2,
}) {
  const mismatchRefs = useRef([]);
  const containerRef = useRef(null);

  const dataModelTabs =
    selectedTab === DashboardTabItems.DataModel
      ? [
          `${DataModelTabName.Columns} ${getDiffCount(
            data?.data?.columns ?? []
          )}`,
          `${DataModelTabName.Relationships} ${getDiffCount(
            data?.data?.relationships ?? []
          )}`,
          `${DataModelTabName.TemporaryTables} ${getDiffCount(
            data?.data?.calculated_tables ?? []
          )}`,
        ]
      : [];

  const parametersTabs =
    selectedTab === DashboardTabItems.Parameters
      ? [
          `${ParametersTabsItems.DashbordParameters} ${getDiffCount(
            data?.data?.parameter_diff ?? []
          )}`,
          `${ParametersTabsItems.PowerQueryParameters} ${getDiffCount(
            data?.data?.expression_diff ?? []
          )}`,
        ]
      : [];

  const [jsonData, setJsonData] = React.useState();
  React.useEffect(() => {
    switch (category) {
      case CompareFormOptions.Dashboard:
        switch (selectedTab) {
          case DashboardTabItems.VisualLayout:
            setJsonData([]);
            break;
          case DashboardTabItems.MQuery:
            setJsonData(data.data);
            break;
          case DashboardTabItems.DataModel:
            setJsonData(data.data.columns);
            break;
          case DashboardTabItems.DaxQuery:
            setJsonData(data.data);
            break;
          case DashboardTabItems.Parameters:
            setJsonData(data.data.parameter_diff);
            break;
          case DashboardTabItems.Summary:
            setJsonData([]);
            break;
        }
        break;
      case CompareFormOptions.Dataflow:
        switch (selectedTab) {
          case DataFlowTabItems.MQuery:
            setJsonData(data.data);
            break;
          case DataFlowTabItems.DataModel:
            setJsonData(data.data);
            break;
          case DataFlowTabItems.Parameter:
            setJsonData(data.data);
            break;
          case DataFlowTabItems.Summary:
            setJsonData([]);
            break;
        }
        break;
    }
  }, [selectedTab]);

  const mismatchIndexes = Array.isArray(jsonData)
    ? jsonData
        .map((item, idx) => (item.tag !== JsonStatus.Matched ? idx : null))
        .filter((i) => i !== null)
    : [];

  const [currentMismatch, setCurrentMismatch] = useState(0);

  const scrollToMismatch = (mismatchListIndex) => {
    const actualIndex = mismatchIndexes[mismatchListIndex];
    const ref = mismatchRefs.current[actualIndex];
    if (ref) {
      ref.scrollIntoView({ behavior: "smooth", block: "center" });
      setCurrentMismatch(mismatchListIndex);
    }
  };

  const goToNextMismatch = () => {
    if (currentMismatch < mismatchIndexes.length - 1) {
      scrollToMismatch(currentMismatch + 1);
    }
  };

  const goToPreviousMismatch = () => {
    if (currentMismatch > 0) {
      scrollToMismatch(currentMismatch - 1);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const dataIndex = parseInt(
              entry.target.getAttribute("data-mismatch-index")
            );
            const mismatchListIndex = mismatchIndexes.indexOf(dataIndex);
            if (mismatchListIndex !== -1) {
              setCurrentMismatch(mismatchListIndex);
            }
          }
        });
      },
      {
        root: containerRef.current,
        threshold: 0.6,
      }
    );

    mismatchIndexes.forEach((index) => {
      const el = mismatchRefs.current[index];
      if (el) {
        el.setAttribute("data-mismatch-index", index);
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [jsonData]);

  const handleDataModelTabChange = useCallback(
    (tab) => {
      if (tab.includes(DataModelTabName.Columns)) {
        setJsonData(data.data.columns);
      } else if (tab.includes(DataModelTabName.Relationships)) {
        setJsonData(data.data.relationships);
      } else if (tab.includes(DataModelTabName.TemporaryTables)) {
        setJsonData(data.data.calculated_tables);
      }
      if (containerRef.current) {
        containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [jsonData]
  );

  const handleParametersTabChange = useCallback(
    (tab) => {
      if (tab.includes(ParametersTabsItems.DashbordParameters)) {
        setJsonData(data.data.parameter_diff);
      } else if (tab.includes(ParametersTabsItems.PowerQueryParameters)) {
        setJsonData(data.data.expression_diff);
      }
      if (containerRef.current) {
        containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
      }
    },
    [jsonData]
  );

  const renderTabBar = () => {
    if (category !== CompareFormOptions.Dashboard) return null;

    if (selectedTab === DashboardTabItems.DataModel) {
      return (
        <InnerTabBar
          tabItems={dataModelTabs}
          selectedIndex={0}
          onTabChange={handleDataModelTabChange}
        />
      );
    }

    if (selectedTab === DashboardTabItems.Parameters) {
      return (
        <InnerTabBar
          tabItems={parametersTabs}
          selectedIndex={0}
          onTabChange={handleParametersTabChange}
        />
      );
    }

    return null;
  };

  const renderMismatchFinder = () => {
    const excludedTabs = [
      DashboardTabItems.VisualLayout,
      DashboardTabItems.Summary,
      DataFlowTabItems.Summary,
      DataFlowTabItems.FilterModified,
    ];

    if (excludedTabs.includes(selectedTab)) return null;

    return (
      <MismatchFinder
        onPrevious={goToPreviousMismatch}
        onNext={goToNextMismatch}
      />
    );
  };

  const renderDashboardHeader = () => {
    const excludedTabs = [DashboardTabItems.Summary, DataFlowTabItems.Summary, DataFlowTabItems.FilterModified];
    if (excludedTabs.includes(selectedTab)) return null;

    return (
      <DashboardNameHeader
        category={category}
        dashboardName1={dashboardName1}
        workspaceName1={workspaceName1}
        dashboardName2={dashboardName2}
        workspaceName2={workspaceName2}
      />
    );
  };

  const renderVisualLayout = () => {
    if (
      category === CompareFormOptions.Dashboard &&
      selectedTab === DashboardTabItems.VisualLayout
    ) {
      return <VisualLayoutPage data={data} />;
    }
    return null;
  };

  const renderJsonItems = () => {
    if (!Array.isArray(jsonData)) return null;

    return jsonData.map((item, index) => {
      const isMismatch =
        item.tag === JsonStatus.Modified ||
        item.tag === JsonStatus.Json1Only ||
        item.tag === JsonStatus.Json2Only;

      const refCallback = (el) => {
        if (isMismatch) mismatchRefs.current[index] = el;
      };

      const baseProps = {
        key: index,
        ref: isMismatch ? refCallback : null,
        "data-mismatch-index": isMismatch ? index : undefined,
        sx: { display: "flex", width: "100%", gap: 5, mb: 3 },
      };

      switch (item.tag.toLowerCase()) {
        case JsonStatus.Matched:
          return (
            <Box {...baseProps}>
              <Box sx={{ padding: 0, flex: 1 }}>
                <JsonBox data={item.chunk} id={index + 1} />
              </Box>
              <Box sx={{ padding: 0, flex: 1 }}>
                <JsonBox data={item.chunk} id={index + 1} />
              </Box>
            </Box>
          );

        case JsonStatus.Modified:
          return (
            <Box {...baseProps}>
              <Box sx={{ padding: 0, flex: 1 }}>
                <JsonBox
                  data={item.json1}
                  mismatchedKeys={item.mismatched_keys}
                  mismatchDetails={item.mismatch_details}
                  isLeft={true}
                  id={index + 1}
                />
              </Box>
              <Box sx={{ padding: 0, flex: 1 }}>
                <JsonBox
                  data={item.json2}
                  mismatchedKeys={item.mismatched_keys}
                  mismatchDetails={item.mismatch_details}
                  isLeft={false}
                  id={index + 1}
                />
              </Box>
            </Box>
          );

        case JsonStatus.Json1Only:
          return (
            <Box {...baseProps}>
              <Box sx={{ padding: 0, flex: 1 }}>
                <JsonBox
                  backgroundColor="var(--json1-removed-color)"
                  data={item.chunk}
                  id={index + 1}
                />
              </Box>
              <Box sx={{ padding: 0, flex: 1 }} />
            </Box>
          );

        case JsonStatus.Json2Only:
          return (
            <Box {...baseProps}>
              <Box sx={{ padding: 0, flex: 1 }}></Box>
              <Box sx={{ padding: 0, flex: 1 }}>
                <JsonBox
                  backgroundColor="var(--json2-added-color)"
                  data={item.chunk}
                  id={index + 1}
                />
              </Box>
            </Box>
          );

        default:
          return null;
      }
    });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        {renderTabBar()}
      </Box>

      {renderMismatchFinder()}

      {renderDashboardHeader()}

      {selectedTab === DashboardTabItems.Summary ||
      selectedTab === DataFlowTabItems.Summary ? (
        <SummaryPage category={category} id={id} />
      ) : selectedTab === DataFlowTabItems.FilterModified ? (
        <FilterModifiedPage category={category} id={id}/>
      ) : (
        <Box
          ref={containerRef}
          sx={{
            flex: 1,
            overflowY: "auto",
          }}
        >
          {renderVisualLayout()}
          {renderJsonItems()}
        </Box>
      )}
    </Box>
  );
}

const getDiffCount = (data) => {
  return data.filter(
    (item) =>
      item.tag === JsonStatus.Modified ||
      item.tag === JsonStatus.Json1Only ||
      item.tag === JsonStatus.Json2Only
  ).length;
};
