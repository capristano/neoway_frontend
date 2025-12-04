import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import PersonForm from './PersonForm.jsx';

export default function PersonDialog({
  open,
  mode,
  initialValues,
  loading,
  onClose,
  onSubmit,
}) {
  const title = mode === 'edit' ? 'Edit person' : 'New person';

  function handleSubmit(payload) {
    onSubmit(payload);
  }

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogContent dividers>
        <PersonForm
          mode={mode}
          initialValues={initialValues}
          loading={loading}
          onSubmit={handleSubmit}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="outlined" disabled={loading}>
          Cancel
        </Button>
        <Button
          type="submit"
          form="person-form"
          variant="contained"
          disabled={loading}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
