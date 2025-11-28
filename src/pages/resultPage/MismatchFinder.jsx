import { Box, Typography, Button } from "@mui/material";

export default function MismatchFinder({ onPrevious, onNext }) {
  return (
    <Box mb={2} display="flex" alignItems="center">
      <Box ml="auto" display="flex" gap={1}>
        <Button
          variant="outlined"
          size="small"
          onClick={onPrevious}
          sx={{
            color: "#E51E25",
            borderColor: "#E51E25",
            fontStyle: "italic",
            "&:hover": { backgroundColor: "#ffe6e7", borderColor: "#E51E25" },
          }}
        >
          Previous
        </Button>

        <Button
          variant="outlined"
          size="small"
          onClick={onNext}
          sx={{
            color: "#E51E25",
            borderColor: "#E51E25",
            fontStyle: "italic",
            "&:hover": { backgroundColor: "#ffe6e7", borderColor: "#E51E25" },
          }}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
}
