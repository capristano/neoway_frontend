import React, { useEffect, useState } from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  Stack,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { getStatus } from '../../api/statusApi.js';

function formatUptime(seconds) {
  const s = Math.floor(seconds || 0);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  return `${h}h ${m}m ${r}s`;
}

export default function StatusCard() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [uptime, setUptime] = useState('');
  const [totalRequests, setTotalRequests] = useState(0);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await getStatus();
      const uptimeSeconds = data.uptimeSeconds ?? 0;
      const count = data.totalRequestsSinceStart ?? 0;

      setUptime(formatUptime(uptimeSeconds));
      setTotalRequests(count);
    } catch (e) {
      setError('Failed to load status.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <Card sx={{ mb: 2 }}>
      <CardHeader
        title="Server status"
        action={
          <Button
            size="small"
            variant="outlined"
            startIcon={
              loading ? <CircularProgress size={14} /> : <RefreshIcon />
            }
            onClick={load}
            disabled={loading}
          >
            Refresh
          </Button>
        }
      />
      <CardContent>
        {error ? (
          <Typography color="error" variant="body2">
            {error}
          </Typography>
        ) : (
          <Stack direction="row" spacing={4}>
            <Typography variant="body2">
              <strong>Uptime:</strong> {uptime || '—'}
            </Typography>
            <Typography variant="body2">
              <strong>Total requests:</strong> {totalRequests}
            </Typography>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
}
