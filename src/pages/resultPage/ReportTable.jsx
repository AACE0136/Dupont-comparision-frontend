import React, { useState, useEffect } from "react";
import "./ReportTable.css";
import { Box } from "@mui/material";

export default function ReportTable({ data, currentPage, setCurrentPage }) {
  const jsonData = data?.data?.result?.data ?? [];

  if (!Array.isArray(jsonData)) {
    return <Box />;
  }

  const [filteredData, setFilteredData] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const pageData = jsonData.filter((item) => item.Page === currentPage);
    setFilteredData(pageData);
    const uniquePages = [...new Set(jsonData.map((item) => item.Page))];
    setTotalPages(uniquePages.length);
  }, [currentPage]);

  const handlePageClick = (pageNum) => {
    setCurrentPage(pageNum);
  };

  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "...", totalPages];
    } else if (currentPage >= totalPages - 2) {
      return [1, "...", totalPages - 2, totalPages - 1, totalPages];
    } else {
      return [1, "...", currentPage, "...", totalPages];
    }
  };

  const getStatusClass = (status) => {
  switch (status) {
    case "Matched":
      return "status-matched";
    case "Modified":
      return "status-modified";
    case "Only Dashboard A":
      return "status-only-a";
    case "Only Dashboard B":
      return "status-only-b";
    default:
      return "";
  }
};

  return (
    <div className="report-container">
      <div className="table-wrapper">
        <h3 className="report-heading">Report - {filteredData[0]?.Page_Name}</h3>
        <table>
          <thead>
            <tr>
              <th>Parent Title</th>
              <th>Element Type</th>
              <th>Description</th>
              <th>Title A</th>
              <th>Title B</th>
              <th>Match Status</th>
              <th>What Changed</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, idx) => (
              <tr key={idx} className={getStatusClass(row["flag"])}>
                <td>{row["Parent_Title"]}</td>
                <td>{row["Element_Type"]}</td>
                <td>{row["Description"]}</td>
                <td>{row["Title_A_new"]}</td>
                <td>{row["Title_B_new"]}</td>
                <td>{row["flag"]}</td>
                <td>{row["reason_for_flag"]}</td>    
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          ← Previous
        </button>
        {getPageNumbers().map((num, idx) => (
          <button
            key={idx}
            className={num === currentPage ? "active" : ""}
            onClick={() => typeof num === "number" && handlePageClick(num)}
            disabled={num === "..."}
          >
            {num}
          </button>
        ))}
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  );
}


const getStatusClass = (status) => {
  switch (status) {
    case "Matched":
      return "status-matched";
    case "Modified":
      return "status-modified";
    case "Only Dashboard A":
      return "status-only-a";
    case "Only Dashboard B":
      return "status-only-b";
    default:
      return "";
  }
};