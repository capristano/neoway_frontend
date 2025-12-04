import React from 'react';
import {
  Card,
  CardHeader,
  CardContent,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableSortLabel,
  Chip,
  Stack,
  Button,
  Typography,
  TableContainer,
  TablePagination,
  Box,
} from '@mui/material';

function formatCpfCnpj(value) {
  if (!value) return '';
  const digits = String(value).replace(/\D/g, '');
  if (digits.length === 11) {
    return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
  if (digits.length === 14) {
    return digits.replace(
      /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
      '$1.$2.$3/$4-$5',
    );
  }
  return value;
}

export default function PeopleTable({
  rows,
  loading,
  sortBy,
  sortOrder,
  page,
  rowsPerPage,
  totalItems,
  onRequestSort,
  onChangePage,
  onChangeRowsPerPage,
  onEdit,
  onDelete,
  onToggleBlock,
}) {
  const createSortHandler = (property) => () => {
    onRequestSort(property);
  };

  const columns = [
    { id: 'name', label: 'Name' },
    { id: 'cpfCnpjNumber', label: 'CPF / CNPJ' },
    { id: 'blocked', label: 'Status' },
  ];

  return (
    <Card>
      <CardHeader title="People" />
      <CardContent>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    sortDirection={sortBy === column.id ? sortOrder : false}
                  >
                    <TableSortLabel
                      active={sortBy === column.id}
                      direction={sortBy === column.id ? sortOrder : 'asc'}
                      onClick={createSortHandler(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  </TableCell>
                ))}
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {!loading && rows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4}>
                    <Typography variant="body2">No records found.</Typography>
                  </TableCell>
                </TableRow>
              )}

              {rows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{formatCpfCnpj(row.cpfCnpjNumber)}</TableCell>
                  <TableCell>
                    <Chip
                      size="small"
                      label={row.blocked ? 'Blocked' : 'Active'}
                      color={row.blocked ? 'error' : 'success'}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Stack
                      direction="row"
                      spacing={1}
                      justifyContent="flex-end"
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onEdit(row)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => onToggleBlock(row)}
                      >
                        {row.blocked ? 'Unblock' : 'Block'}
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        onClick={() => onDelete(row)}
                      >
                        Delete
                      </Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}

              {loading && (
                <TableRow>
                  <TableCell colSpan={4}>
                    <Typography variant="body2">Loading...</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Box
          sx={{
            mt: 1,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <TablePagination
            component="div"
            count={totalItems}
            page={page - 1}
            onPageChange={(_event, newPage) => onChangePage(newPage + 1)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(event) =>
              onChangeRowsPerPage(parseInt(event.target.value, 10) || 10)
            }
            rowsPerPageOptions={[5, 10, 20, 50]}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
