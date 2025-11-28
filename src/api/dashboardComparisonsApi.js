import axios from "../api/axios";
import { DashboardTabItems } from "../components/TopBar/DashboardTabItems";
import { DataFlowTabItems } from "../components/TopBar/DataflowTabItems";

export const dashboardComparisons = (dashboard_url_1, dashboard_url_2) =>
  axios.post("/dashboard-comparisons/comparisons", { dashboard_url_1: dashboard_url_1, dashboard_url_2: dashboard_url_2 });

export const getDashboardMQuery = (id) => axios.get(`/dashboard-comparisons/${id}/m-query`);

export const getDashboardDaxQuery = (id) => axios.get(`/dashboard-comparisons/${id}/dax`);

export const getDashboardDataModel = (id) => axios.get(`/dashboard-comparisons/${id}/data-model`);

export const getDasahboardParameters = (id) => axios.get(`/dashboard-comparisons/${id}/parameter`);

export const getDasahboardVisualsLayout = (id) => axios.get(`/dashboard-comparisons/${id}/visuals_layout`);

export const getDasahboardScores = (id) => axios.get(`/dashboard-comparisons/${id}/scores`);

export const getDasahboardStatus = (id) => axios.get(`/dashboard-comparisons/${id}/status`);

export const dataflowComparisons = (dataflow_url_1, dataflow_url_2) =>
  axios.post("/dataflow-comparisons/comparisons", { dataflow_url_1: dataflow_url_1, dataflow_url_2: dataflow_url_2 });

export const getDataflowDataModel = (id) => axios.get(`/dataflow-comparisons/${id}/data-model`);

export const getDataflowMQuery = (id) => axios.get(`/dataflow-comparisons/${id}/m-query`);

export const getDataflowParameters = (id) => axios.get(`/dataflow-comparisons/${id}/parameters`);

export const getDataflowScores = (id) => axios.get(`/dataflow-comparisons/${id}/scores`);

export const getDataflowExports = (id) => axios.get(`/exports/${id}/dataflow`);

export const getDashboardExports = (id) => axios.get(`/exports/${id}/dashboard`);

export const getDataflowSummary = (id) => axios.get(`/dataflow-comparisons/${id}/summary`);

export const getDashboardSummary = (id) => axios.get(`/dashboard-comparisons/${id}/summary`);

export const getDataflowFilterModifiedChanges = (id) => axios.get(`/dataflow-comparisons/${id}/filter_modified-changes`);

export const getDashboardFilterModifiedChanges = (id) => axios.get(`/dashboard-comparisons/${id}/filter_modified-changes`);

export const dashboardApiMap = {
  [DashboardTabItems.Summary]: getDashboardSummary,
  [DashboardTabItems.MQuery]: getDashboardMQuery,
  [DashboardTabItems.DaxQuery]: getDashboardDaxQuery,
  [DashboardTabItems.DataModel]: getDashboardDataModel,
  [DashboardTabItems.Parameters]: getDasahboardParameters,
  [DashboardTabItems.VisualLayout]: getDasahboardVisualsLayout,
};

export const dataflowApiMap = {
  [DataFlowTabItems.Summary]: getDataflowSummary,
  [DataFlowTabItems.MQuery]: getDataflowMQuery,
  [DataFlowTabItems.DataModel]: getDataflowDataModel,
  [DataFlowTabItems.Parameter]: getDataflowParameters,
};