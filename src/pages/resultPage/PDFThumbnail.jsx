import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import "../../../src/pdfConfig"; // Import your PDF.js config

function PDFThumbnail({ pdfUrl, pageNumber = 1, scale = 0.3, onClick }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let renderTask = null;
    let cancelled = false;

    const renderThumbnail = async () => {
      const loadingTask = pdfjsLib.getDocument(pdfUrl);
      const pdf = await loadingTask.promise;

      if (cancelled) return;

      const page = await pdf.getPage(pageNumber);
      const viewport = page.getViewport({ scale });

      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext("2d");
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      renderTask = page.render({
        canvasContext: context,
        viewport,
      });

      try {
        await renderTask.promise;
      } catch (err) {
        if (err?.name !== "RenderingCancelledException") {
          console.error("PDF render error:", err);
        }
      }
    };

    renderThumbnail();

    // Cancel previous render task on unmount or change
    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfUrl, pageNumber, scale]);

  return (
    <div
      onClick={onClick}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover", // Maintain aspect ratio
        }}
      />
    </div>
  );
}

export default PDFThumbnail;
