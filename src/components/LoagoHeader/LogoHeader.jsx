import React from 'react';
import { Box, Typography } from '@mui/material';

export default function LogoHeader() {
  return (
    <Box textAlign="center" mb={2}>
      <img src="compareLogo.png" alt="Compare Logo" style={{ marginBottom: 10 }} />
      <Typography variant="h6" fontWeight="bold" fontStyle="italic">Compare your Dashboard</Typography>
      <Typography variant="body2" color="textSecondary" fontStyle="italic" fontFamily= 'Body, sans-serif'>Input your Dashboard links and<br></br> find out the differences</Typography>
    </Box>
  );
}