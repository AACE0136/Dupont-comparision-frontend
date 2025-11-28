import React, { useEffect, useState, useRef, useCallback } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import 'pdfjs-dist/web/pdf_viewer.css';
import '../../../src/pdfConfig'; // Ensure this correctly configures pdfjsLib.GlobalWorkerOptions

const FullPdfViewer = ({ pdfUrl }) => {
  const [pdf, setPdf] = useState(null);
  const viewerRef = useRef();
  const containerRef = useRef();

  // Load and set PDF document
  useEffect(() => {
    console.log('Loading PDF:', pdfUrl);

    const loadingTask = pdfjsLib.getDocument({ url: pdfUrl, disableStream: true });
    let destroyed = false;

    loadingTask.promise
      .then((loadedPdf) => {
        if (!destroyed) {
          setPdf(loadedPdf);
        }
      })
      .catch((err) => {
        console.error('Error loading PDF:', err);
      });

    return () => {
      destroyed = true;
      loadingTask.destroy?.();
    };
  }, [pdfUrl]);

  // Render PDF pages
  const renderPages = useCallback(async () => {
    if (!pdf || !viewerRef.current || !containerRef.current) return;

    viewerRef.current.innerHTML = ''; // Clear old canvases
    const containerWidth = containerRef.current.clientWidth;

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const unscaledViewport = page.getViewport({ scale: 1 });

      const scale = containerWidth / unscaledViewport.width;
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      // Styling for canvas
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      canvas.style.display = 'block';
      canvas.style.margin = '0 auto';

      viewerRef.current.appendChild(canvas);

      await page.render({
        canvasContext: context,
        viewport,
      }).promise;
    }
  }, [pdf]);

  // Re-render on resize
  useEffect(() => {
    if (!pdf) return;

    renderPages(); // Initial render

    const handleResize = () => {
      clearTimeout(window._resizeTimeout);
      window._resizeTimeout = setTimeout(() => {
        renderPages();
      }, 200); // debounce
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(window._resizeTimeout);
    };
  }, [pdf, renderPages]);

  return (
    <div ref={containerRef} style={{ width: '100%', overflowX: 'hidden' }}>
      <div ref={viewerRef} />
    </div>
  );
};

export default FullPdfViewer;