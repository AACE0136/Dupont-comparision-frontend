import React from 'react';
import { Box, Radio, RadioGroup, FormControlLabel } from '@mui/material';
import { CompareFormOptions } from '../../pages/compareDashboardPage/CompareFormOptions';

export default function RadioSelector({ selected, onChange }) {
  return (
    <Box display="flex" justifyContent="center" mb={3}>
      <RadioGroup row value={selected} onChange={(e) => onChange(e.target.value)}>
        <FormControlLabel value={CompareFormOptions.Dashboard} control={<Radio sx={{ color: '#000', '&.Mui-checked': { color: '#000' } }} />} label="Dashboard" />
        <FormControlLabel value={CompareFormOptions.Dataflow} control={<Radio sx={{ color: '#000', '&.Mui-checked': { color: '#000' } }} />} label="Dataflow" />
      </RadioGroup>
    </Box>
  );
}