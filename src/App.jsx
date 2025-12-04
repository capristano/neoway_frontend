import React, { useEffect, useMemo, useState } from 'react';
import { Container, Box, Snackbar, Alert, Fab } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import LoginForm from './components/auth/LoginForm.jsx';
import RegisterForm from './components/auth/RegisterForm.jsx';
import StatusCard from './components/status/StatusCard.jsx';
import PeopleTable from './components/people/PeopleTable.jsx';
import PersonDialog from './components/people/PersonDialog.jsx';
import ConfirmDialog from './components/common/ConfirmDialog.jsx';
import AppToolbar from './components/layout/AppToolbar.jsx';
import { login, register } from './api/authApi.js';
import {
  getPeople,
  createPerson,
  updatePerson,
  deletePerson,
  validateCpfCnpj,
} from './api/personApi.js';
import { loadStoredToken, setAuthToken } from './api/httpClient.js';

export default function App() {
  const [token, setToken] = useState(loadStoredToken());
  const [authMode, setAuthMode] = useState('login');

  const [people, setPeople] = useState([]);
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');

  const [loadingList, setLoadingList] = useState(false);
  const [loadingMutation, setLoadingMutation] = useState(false);
  const [loadingLogin, setLoadingLogin] = useState(false);
  const [loadingRegister, setLoadingRegister] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState('create');
  const [dialogPerson, setDialogPerson] = useState(null);

  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    title: '',
    description: '',
    onConfirm: null,
  });

  useEffect(() => {
    if (token) {
      setAuthToken(token);
    }
  }, [token]);

  async function loadPeople() {
    if (!token) return;
    setLoadingList(true);
    setError('');
    try {
      const data = await getPeople({
        page,
        limit: rowsPerPage,
        sortBy,
        sortOrder,
      });

      setPeople(data.people || []);
      setTotalItems(data.pagination?.totalItems || 0);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (e) {
      setError('Failed to load people.');
    } finally {
      setLoadingList(false);
    }
  }

  useEffect(() => {
    if (token) {
      loadPeople();
    }
  }, [token, page, rowsPerPage, sortBy, sortOrder]);

  async function handleLogin(credentials) {
    setLoadingLogin(true);
    setLoginError('');
    setError('');
    try {
      const result = await login(credentials);
      if (!result.token) {
        setLoginError('Token not returned by API.');
        return;
      }
      setToken(result.token);
      setAuthToken(result.token);
    } catch (e) {
      if (e.response?.status === 401) {
        setLoginError('Invalid credentials.');
      } else {
        setLoginError('Login failed.');
      }
    } finally {
      setLoadingLogin(false);
    }
  }

  async function handleRegister(data) {
    setLoadingRegister(true);
    setRegisterError('');
    setError('');
    try {
      await register(data);
      setSuccess('User registered successfully. You can login now.');
      setAuthMode('login');
    } catch (e) {
      const apiError = e.response?.data?.error;
      setRegisterError(apiError || 'Registration failed.');
    } finally {
      setLoadingRegister(false);
    }
  }

  function handleLogout() {
    setToken(null);
    setAuthToken(null);
    setPeople([]);
    setPage(1);
    setTotalItems(0);
  }

  function handleRequestSort(column) {
    const isAsc = sortBy === column && sortOrder === 'asc';
    setSortBy(column);
    setSortOrder(isAsc ? 'desc' : 'asc');
    setPage(1);
  }

  function handleChangePage(newPage) {
    setPage(newPage);
  }

  function handleChangeRowsPerPage(newRowsPerPage) {
    setRowsPerPage(newRowsPerPage);
    setPage(1);
  }

  function openCreateDialog() {
    setDialogMode('create');
    setDialogPerson(null);
    setDialogOpen(true);
  }

  function handleEdit(person) {
    setDialogMode('edit');
    setDialogPerson(person);
    setDialogOpen(true);
  }

  function handleDelete(person) {
    setConfirmDialog({
      open: true,
      title: 'Delete person',
      description: `Do you really want to delete ${person.name}?`,
      onConfirm: async () => {
        setLoadingMutation(true);
        setError('');
        setSuccess('');

        try {
          await deletePerson(person.id);
          setSuccess('Person deleted successfully.');
          await loadPeople();
        } catch (e) {
          setError('Failed to delete person.');
        } finally {
          setLoadingMutation(false);
          setConfirmDialog((prev) => ({
            ...prev,
            open: false,
            onConfirm: null,
          }));
        }
      },
    });
  }

  async function handleToggleBlock(person) {
    setLoadingMutation(true);
    setError('');
    setSuccess('');
    try {
      await updatePerson(person.id, {
        name: person.name,
        blocked: !person.blocked,
      });
      setSuccess(
        `Person ${!person.blocked ? 'blocked' : 'unblocked'} successfully.`,
      );
      await loadPeople();
    } catch (e) {
      setError('Failed to toggle block.');
    } finally {
      setLoadingMutation(false);
    }
  }

  async function handleSubmitPerson(payload) {
    setLoadingMutation(true);
    setError('');
    setSuccess('');

    try {
      if (dialogMode === 'edit' && payload.id) {
        await updatePerson(payload.id, {
          name: payload.name,
          blocked: payload.blocked,
        });
        setSuccess('Person updated successfully.');
      } else {
        const validation = await validateCpfCnpj(payload.cpfCnpjNumber);

        if (!validation.isValid) {
          setError('CPF/CNPJ is invalid.');
          return;
        }

        await createPerson({
          name: payload.name,
          cpfCnpjNumber: payload.cpfCnpjNumber,
          blocked: payload.blocked,
        });
        setSuccess('Person created successfully.');
      }

      setDialogOpen(false);
      setDialogPerson(null);
      await loadPeople();
    } catch (e) {
      setError('Failed to save person.');
    } finally {
      setLoadingMutation(false);
    }
  }

  if (!token) {
    return (
      <>
        <AppToolbar loggedIn={false} />

        <Box
          sx={{
            minHeight: '100vh',
            bgcolor: 'background.default',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Container
            sx={{
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            {authMode === 'login' ? (
              <LoginForm
                loading={loadingLogin}
                error={loginError}
                onLogin={handleLogin}
                onSwitchToRegister={() => setAuthMode('register')}
              />
            ) : (
              <RegisterForm
                loading={loadingRegister}
                error={registerError}
                onRegister={handleRegister}
                onSwitchToLogin={() => setAuthMode('login')}
              />
            )}
          </Container>

          <Snackbar
            open={Boolean(success)}
            autoHideDuration={4000}
            onClose={() => setSuccess('')}
          >
            <Alert
              severity="success"
              variant="filled"
              onClose={() => setSuccess('')}
            >
              {success}
            </Alert>
          </Snackbar>
        </Box>
      </>
    );
  }

  return (
    <>
      <AppToolbar loggedIn onLogout={handleLogout} />

      <Container sx={{ py: 3, maxWidth: 1200 }}>
        <StatusCard />

        <PeopleTable
          rows={people}
          loading={loadingList || loadingMutation}
          sortBy={sortBy}
          sortOrder={sortOrder}
          page={page}
          rowsPerPage={rowsPerPage}
          totalItems={totalItems}
          onRequestSort={handleRequestSort}
          onChangePage={handleChangePage}
          onChangeRowsPerPage={handleChangeRowsPerPage}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleBlock={handleToggleBlock}
        />

        <PersonDialog
          open={dialogOpen}
          mode={dialogMode}
          initialValues={dialogPerson}
          loading={loadingMutation}
          onClose={() => setDialogOpen(false)}
          onSubmit={handleSubmitPerson}
        />

        <ConfirmDialog
          open={confirmDialog.open}
          title={confirmDialog.title}
          description={confirmDialog.description}
          confirmLabel="Delete"
          cancelLabel="Cancel"
          loading={loadingMutation}
          onConfirm={confirmDialog.onConfirm}
          onClose={() =>
            setConfirmDialog((prev) => ({
              ...prev,
              open: false,
              onConfirm: null,
            }))
          }
        />

        <Fab
          color="primary"
          aria-label="add person"
          onClick={openCreateDialog}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1300,
          }}
        >
          <AddIcon />
        </Fab>

        <Snackbar
          open={Boolean(error)}
          autoHideDuration={5000}
          onClose={() => setError('')}
        >
          <Alert severity="error" variant="filled" onClose={() => setError('')}>
            {error}
          </Alert>
        </Snackbar>

        <Snackbar
          open={Boolean(success)}
          autoHideDuration={4000}
          onClose={() => setSuccess('')}
        >
          <Alert
            severity="success"
            variant="filled"
            onClose={() => setSuccess('')}
          >
            {success}
          </Alert>
        </Snackbar>
      </Container>
    </>
  );
}
