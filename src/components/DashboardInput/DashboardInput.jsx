import { Box, TextField, Typography } from '@mui/material';
import { useState, useRef } from 'react';
 
export default function DashboardInput({
  text1,
  text2,
  setText1,
  setText2,
  selectedRadio,
  text1Error,
  text2Error,
}) {
  const [isText1Focused, setIsText1Focused] = useState(false);
  const [isText2Focused, setIsText2Focused] = useState(false);
  const blurTimeout1 = useRef(null);
  const blurTimeout2 = useRef(null);
 
  return (
    <Box
      mt={4}
      mx="auto"
      width="100%"
      maxWidth="1000px" // <- key width control
      display="flex"
      justifyContent="space-between"
      alignItems="flex-start"
      gap={3}
    >
      {/* Left Field */}
      <Box flex={1}>
        <Typography fontStyle="italic" fontWeight="bold" gutterBottom sx={{ textAlign: 'left' }}>
          {selectedRadio} 1
        </Typography>
        <Box
          sx={{
            border: `1px solid ${isText1Focused || text1Error ? '#E51E25' : '#ccc'}`,
            borderRadius: 2,
            p: 1,
          }}
        >
          <TextField
            multiline
            fullWidth
            placeholder="Paste the URL of the dashboards to compare"
            variant="standard"
            value={text1}
            onChange={(e) => setText1(e.target.value)}
            onFocus={() => {
              clearTimeout(blurTimeout1.current);
              setIsText1Focused(true);
            }}
            onBlur={() => {
              blurTimeout1.current = setTimeout(() => {
                setIsText1Focused(false);
              }, 200);
            }}
            error={!!text1Error}
            helperText={text1Error}
            InputProps={{
              disableUnderline: true,
              sx: {
                height: '200px',
                alignItems: 'flex-start',
                overflow: 'auto',
              },
            }}
            sx={{
              '& .MuiInputBase-root': {
                height: '200px',
              },
              '& .MuiInputBase-input': {
                height: '100%',
                overflowY: 'auto',
                resize: 'none',
              },
            }}
          />
        </Box>
      </Box>
 
      {/* VS */}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        minWidth="30px"
        height="200px"
      >
        <Typography variant="h6" fontStyle="italic">vs</Typography>
      </Box>
 
      {/* Right Field */}
      <Box flex={1}>
        <Typography fontStyle="italic" fontWeight="bold" gutterBottom sx={{ textAlign: 'left' }}>
          {selectedRadio} 2
        </Typography>
        <Box
          sx={{
            border: `1px solid ${isText2Focused || text2Error ? '#E51E25' : '#ccc'}`,
            borderRadius: 2,
            p: 1,
          }}
        >
          <TextField
            multiline
            fullWidth
            placeholder="Please paste the url of the dashboards to compare"
            variant="standard"
            value={text2}
            onChange={(e) => setText2(e.target.value)}
            onFocus={() => {
              clearTimeout(blurTimeout2.current);
              setIsText2Focused(true);
            }}
            onBlur={() => {
              blurTimeout2.current = setTimeout(() => {
                setIsText2Focused(false);
              }, 200);
            }}
            error={!!text2Error}
            helperText={text2Error}
            InputProps={{
              disableUnderline: true,
              sx: {
                height: '200px',
                alignItems: 'flex-start',
                overflow: 'auto',
              },
            }}
            sx={{
              '& .MuiInputBase-root': {
                height: '200px',
              },
              '& .MuiInputBase-input': {
                height: '100%',
                overflowY: 'auto',
                resize: 'none',
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}