import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  Stack,
  TextField,
  Button,
  Typography,
} from '@mui/material';

export default function LoginForm({
  loading,
  error,
  onLogin,
  onSwitchToRegister,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    onLogin({ email, password });
  }

  return (
    <Card
      component="form"
      onSubmit={handleSubmit}
      sx={{ width: '100%', maxWidth: 420 }}
    >
      <CardHeader
        title="Login"
        subheader="Enter your credentials to access the app."
      />
      <CardContent>
        <Stack spacing={2}>
          <TextField
            label="Email"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
          <TextField
            label="Password"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          {error && (
            <Typography variant="body2" color="error">
              {error}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Login'}
          </Button>

          <Button
            type="button"
            variant="text"
            fullWidth
            onClick={onSwitchToRegister}
            disabled={loading}
          >
            Create an account
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
