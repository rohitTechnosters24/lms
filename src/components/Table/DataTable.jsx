import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Box,
  CircularProgress,
  Paper,
} from '@mui/material';

const DataTable = ({
  rows = [],
  columns = [],
  loading = false,
  paginationProps = {},
  getRowClassName,
  customSx = {},
  onRowClick,
  ...props
}) => {
  const { page = 0, limit = 10, total = 0, setPage, setLimit } = paginationProps;

  const handleChangePage = (event, newPage) => {
    if (setPage) setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    if (setLimit) setLimit(parseInt(event.target.value, 10));
    if (setPage) setPage(0);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper sx={{ width: '100%', ...customSx }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell 
                  key={column.field} 
                  style={{ 
                    width: column.width || (column.flex ? 'auto' : column.minWidth || 150),
                    minWidth: column.minWidth || 'auto'
                  }}
                >
                  {column.headerName}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow
                key={row.id || index}
                hover
                onClick={() => onRowClick && onRowClick({ row })}
                sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
                className={getRowClassName ? getRowClassName({ row }) : ''}
              >
                {columns.map((column) => (
                  <TableCell key={`${row.id || index}-${column.field}`}>
                    {column.renderCell 
                      ? column.renderCell({ value: row[column.field], row })
                      : row[column.field]
                    }
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      
      {setPage && setLimit && (
        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={limit}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      )}
    </Paper>
  );
};

export default DataTable;

