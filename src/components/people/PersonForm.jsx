import React, { useEffect, useMemo, useState } from 'react';
import { Stack, TextField, FormControlLabel, Switch } from '@mui/material';

const emptyValues = {
  id: null,
  name: '',
  cpfCnpjNumber: '',
  blocked: false,
};

export default function PersonForm({ mode, initialValues, loading, onSubmit }) {
  const [local, setLocal] = useState(emptyValues);
  const [errors, setErrors] = useState({
    name: '',
    cpfCnpjNumber: '',
  });

  useEffect(() => {
    setLocal({
      id: initialValues?.id ?? null,
      name: initialValues?.name ?? '',
      cpfCnpjNumber: initialValues?.cpfCnpjNumber ?? '',
      blocked: initialValues?.blocked ?? false,
    });
    setErrors({ name: '', cpfCnpjNumber: '' });
  }, [initialValues]);

  const isEdit = useMemo(() => mode === 'edit', [mode]);

  function handleChange(field, value) {
    setLocal((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const nextErrors = { name: '', cpfCnpjNumber: '' };
    let ok = true;

    if (!local.name.trim()) {
      nextErrors.name = 'Name is required.';
      ok = false;
    }

    if (!isEdit && !local.cpfCnpjNumber.trim()) {
      nextErrors.cpfCnpjNumber = 'CPF/CNPJ is required.';
      ok = false;
    }

    setErrors(nextErrors);
    return ok;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      id: local.id,
      name: local.name.trim(),
      cpfCnpjNumber: local.cpfCnpjNumber.replace(/\D/g, ''),
      blocked: local.blocked,
    };

    onSubmit(payload);
  }

  return (
    <form id="person-form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            label="Name"
            fullWidth
            value={local.name}
            onChange={(e) => handleChange('name', e.target.value)}
            disabled={loading}
            error={Boolean(errors.name)}
            helperText={errors.name}
          />
          <TextField
            label="CPF / CNPJ"
            fullWidth
            value={local.cpfCnpjNumber}
            onChange={(e) => handleChange('cpfCnpjNumber', e.target.value)}
            disabled={loading || isEdit}
            error={Boolean(errors.cpfCnpjNumber)}
            helperText={
              isEdit ? 'CPF/CNPJ cannot be changed.' : errors.cpfCnpjNumber
            }
          />
        </Stack>

        <FormControlLabel
          control={
            <Switch
              checked={local.blocked}
              disabled={loading}
              onChange={(e) => handleChange('blocked', e.target.checked)}
            />
          }
          label="Add to blocklist"
        />
      </Stack>
    </form>
  );
}
