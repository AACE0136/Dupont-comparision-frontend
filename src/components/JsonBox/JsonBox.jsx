import React, { useRef, useEffect, useState } from "react";
import { Typography, Box, Card, CardContent } from "@mui/material";
import { diffWordsWithSpace } from "diff"; // npm install diff

export default function JsonBox({
  backgroundColor,
  data,
  mismatchedKeys = [],
  mismatchDetails,
  isLeft = true,
  id,
}) {
  const [screenSize, setScreenSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const updateScreenSize = () => {
    setScreenSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });
  };

  useEffect(() => {
    window.addEventListener("resize", updateScreenSize);

    return () => {
      window.removeEventListener("resize", updateScreenSize);
    };
  }, []);

  return (
    <div style={{ display: "flex", gap: 4 }}>
      <Typography variant="p" fontWeight={600} color="gray">{id}</Typography>
      <Card
        sx={{
          padding: 1,
          borderRadius: 2,
          backgroundColor: backgroundColor ?? "#f6f6f5",
          border: "1px solid #d3d3d3",
        }}
        elevation={0}
      >
        <Box
          sx={{
            fontSize: 13,
            whiteSpace: "pre-wrap",
            textAlign: "left",
            fontFamily: "monospace",
            lineHeight: 1.6,
          }}
        >
          <JsonBlock
            data={data}
            mismatches={mismatchedKeys}
            mismatchDetails={mismatchDetails}
            isLeft={isLeft}
          />
        </Box>
      </Card>
    </div>
  );
}

const highlightDiff = (oldText, newText) => {
  const oldStr = String(oldText ?? "");
  const newStr = String(newText ?? "");

  const diff = diffWordsWithSpace(oldStr, newStr);
  return diff
    .filter((part) => !part.added)
    .map((part, index) => {
      const style = {
        backgroundColor: part.removed
          ? "var(--json-modified-color)"
          : "transparent",
      };
      return (
        <span key={index} style={style}>
          {part.value}
        </span>
      );
    });
};

const JsonBlock = ({
  data,
  mismatches,
  mismatchDetails,
  isLeft = true,
}) => (
  <div>
    {Object.entries(data).map(([key, value]) => {
      const isMismatch = mismatches.includes(key);
      if (key === "Type" || key === "Kind")
        return("")
      return (
        <Box
          key={key}
          sx={{
            overflowWrap: "break-word",
            wordBreak: "break-word",
            width: "100%",
          }}
        >
          <Typography
            sx={{
              display: "inline",
              color: "#2C2E2F",
              fontWeight: "normal",
              //backgroundColor: isMismatch ? "var(--json-modified-color)" : "transparent",
              fontSize: 13,
            }}
          >
            {key}:{" "}
            {isMismatch
              ? isLeft
                ? highlightDiff(
                    mismatchDetails[key].json1,
                    mismatchDetails[key].json2
                  )
                : highlightDiff(
                    mismatchDetails[key].json2,
                    mismatchDetails[key].json1
                  )
              : JSON.stringify(value)
                  .split("\\n")
                  .map((line, index) => (
                    <React.Fragment key={index}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
          </Typography>
        </Box>
      );
    })}
  </div>
);
