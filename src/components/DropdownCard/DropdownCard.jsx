import React, { useState } from 'react';
import { Card, MenuItem, Select, Typography, Box } from '@mui/material';
import { WidthFull } from '@mui/icons-material';

const DropdownCard = () => {
  const [selectedTitle, setSelectedTitle] = useState('');

  const handleChange = (event) => {
    setSelectedTitle(event.target.value);
  };

  return (
    <div>
     {/* <Box mb={0} display="flex" width={'felx'} alignItems="center">
      <Card > */}
        <Select
          value={selectedTitle}
          onChange={handleChange}
          displayEmpty
          fullWidth
          variant="standard"
          sx={{ fontStyle: 'italic' }}
        >
          <MenuItem value="" disabled>
            Title Placeholder
          </MenuItem>
          <MenuItem value="Option 1">Option 1</MenuItem>
          <MenuItem value="Option 2">Option 2</MenuItem>
          <MenuItem value="Option 3">Option 3</MenuItem>
        </Select>

        {/* Show selected value */}
        {/* {selectedTitle && (
          <Typography variant="body2" mt={2}>
            Selected: {selectedTitle}
          </Typography>
        )} */}
      {/* </Card>
     </Box> */}
    </div>
  );
};

export default DropdownCard;
