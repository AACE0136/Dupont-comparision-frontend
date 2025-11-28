import { Box, Typography, CircularProgress } from '@mui/material';
export default function Loader({ loadingText }) {
  return (
    <Box display="flex" flexDirection="column" alignItems="center">
      <CircularProgress />
      <Typography mt={2}>{loadingText}</Typography>
    </Box>
  );
}



