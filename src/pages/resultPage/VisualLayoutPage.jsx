import React from "react";
import { Box, Dialog, Typography } from "@mui/material";
import "./VisualLayoutPage.css";
import ReportTable from "./ReportTable";
import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import "../../../src/";
import PDFThumbnail from "./PDFThumbnail";
import FullPdfViewer from "./FullPdfViewer";

export default function VisualLayoutPage({ data }) {
  const [open, setOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const leftScrollRef = useRef();
  const rightScrollRef = useRef();
  const isSyncingRef = useRef(false); // prevent infinite loop

  const syncScroll = (source, target) => {
    if (isSyncingRef.current) return;

    isSyncingRef.current = true;
    target.scrollTop = source.scrollTop;

    // Wait for scroll to complete before resetting the flag
    setTimeout(() => {
      isSyncingRef.current = false;
    }, 10);
  };


  const dashboard1_pdf = data?.data?.result?.pdf.dashboard1_pdf ?? "";
  const dashboard2_pdf = data?.data?.result?.pdf.dashboard2_pdf ?? "";
  

  return (
    <div>
     <Box sx={{ display: "flex", width: "100%", gap: 1, mb: 2.5, mt: 1, justifyContent: "center", alignItems: "center" }} >
        {/* Left Box */}
        <Box className="preview-box">
            <PDFThumbnail pdfUrl= {dashboard1_pdf} scale={0.25} onClick={handleClickOpen} pageNumber={currentPage} />
        <Box className="overlay">Click to view</Box>
      </Box>

      {/* VS Text */}
      <Box className="vs-text">VS</Box>

      {/* Right Box */}
      <Box className="preview-box">
        <PDFThumbnail pdfUrl= {dashboard2_pdf} scale={0.25} onClick={handleClickOpen} pageNumber={currentPage}/>
        <Box className="overlay">Click to view</Box>
      </Box>
    </Box>

    {/* Report table */}
      <ReportTable data={data} currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <Dialog
  open={open}
  onClose={handleClose}
  slotProps={{
    paper: {
      sx: {
        width: "90vw",
        height: "90vh",
        margin: "auto",
        maxWidth: "none",
        maxHeight: "none",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        padding: 2,
      },
    },
  }}
>
  <div className="dialog-content">
    <div
      ref={leftScrollRef}
      className="pdf-viewer-pane"
      onScroll={() => syncScroll(leftScrollRef.current, rightScrollRef.current)}
    >
      <FullPdfViewer key="pdf1" pdfUrl= {dashboard1_pdf} />
    </div>

    <div
      ref={rightScrollRef}
      className="pdf-viewer-pane"
      onScroll={() => syncScroll(rightScrollRef.current, leftScrollRef.current)}
    >
      <FullPdfViewer key="pdf2" pdfUrl= {dashboard2_pdf} />
    </div>
  </div>
</Dialog>
    </div>
  );
}
