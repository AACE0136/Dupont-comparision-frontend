import { Box } from "@mui/material";

import { JsonStatus } from "../../components/JsonCompareBlock/JsonStatus";
import JsonBox from "../../components/JsonBox/JsonBox";

export default function RenderJsonItems({ jsonData }) {
  if (!Array.isArray(jsonData)) return null;
  return jsonData.map((item, index) => {
    const baseProps = {
      key: index,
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
}
