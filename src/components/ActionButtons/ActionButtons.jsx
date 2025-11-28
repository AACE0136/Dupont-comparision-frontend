import React from 'react';
import { Box, Button } from '@mui/material';

export default function ActionButtons({ onClear, onSubmit }) {

  return (
    <Box mt={2} textAlign="center">
      <Button type="submit" onClick={onSubmit} variant="contained" sx={{ mr: 2, backgroundColor: '#E51E25', color: '#fff', '&:hover': { backgroundColor: '#c1181d' } }}>
        Submit
      </Button>
      <Button variant="outlined" onClick={onClear} sx={{ borderColor: '#E51E25', color: '#E51E25', '&:hover': { borderColor: '#c1181d', color: '#c1181d' } }}>
        Clear
      </Button>
    </Box>
  );
}