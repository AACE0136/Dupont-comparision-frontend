// src/components/TopBar.jsx
import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import styles from './TopBar.module.css';

const TopBar = ({ title = 'Comparing Tool' }) => {
  return (
    <AppBar position="static" className={styles.appBar}>
      <Toolbar className={styles.toolbar}>
        <Typography variant="h6" className={styles.title}>
          {title}
        </Typography>
        <Box className={styles.profile}>
          <AccountCircleIcon />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopBar;
