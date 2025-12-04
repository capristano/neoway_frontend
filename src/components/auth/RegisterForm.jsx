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

export default function RegisterForm({
  loading,
  error,
  onRegister,
  onSwitchToLogin,
}) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const mismatch = password && confirm && password !== confirm;

  function handleSubmit(event) {
    event.preventDefault();
    if (mismatch) return;
    onRegister({ firstName, lastName, email, password });
  }

  return (
    <Card
      component="form"
      onSubmit={handleSubmit}
      sx={{ width: '100%', maxWidth: 480 }}
    >
      <CardHeader
        title="Register"
        subheader="Create an account to start managing CPFs/CNPJs."
      />
      <CardContent>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField
              label="First name"
              fullWidth
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              disabled={loading}
            />
            <TextField
              label="Last name"
              fullWidth
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              disabled={loading}
            />
          </Stack>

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

          <TextField
            label="Confirm password"
            type="password"
            fullWidth
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            disabled={loading}
            error={mismatch}
            helperText={mismatch ? 'Passwords do not match.' : ''}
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
            disabled={loading || mismatch}
          >
            {loading ? 'Registering...' : 'Register'}
          </Button>

          <Button
            type="button"
            variant="text"
            fullWidth
            onClick={onSwitchToLogin}
            disabled={loading}
          >
            Already have an account? Login
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
