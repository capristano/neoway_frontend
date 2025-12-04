import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

export default function AppToolbar({ loggedIn, onLogout }) {
  function handleLogout() {
    if (!loggedIn) return;
    if (onLogout) onLogout();
  }

  return (
    <AppBar position="static" elevation={0}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Neoway
        </Typography>
        {loggedIn && (
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
