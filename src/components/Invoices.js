import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function Invoices() {

  const params = useParams();
  const navigate = useNavigate();
  const [rows, setRows] = useState([

  ]);

  const columns = [
    { field: 'id', headerName: 'ID', width: 350 },
    {
      field: 'sessionYear',
      headerName: 'Session Year',
      width: 650,
      renderCell: (params) => {
        return (
          <>

            <Link to={'/invoice/' + params.row.sessionYear} >
              {params.row.sessionYear}
            </Link>

          </>
        );
      },
    },
  ];

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this")) {
      const res = await fetch('http://127.0.0.1:8000/api/bankDetail/' + id, {
        method: 'DELETE',
      });
      const result = await res.json();
      if (result.status === true) {
        const newRows = rows.filter((b) => b.id != id);
        setRows(newRows);
        navigate('/BankDetails');
        toast('BankDetail deleted successfully');

      }
    }
  }




  const handleRowdata = async () => {
    const token = localStorage.getItem('accessToken');
    const res = await fetch('http://127.0.0.1:8000/api/invoice', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      },
    });
    const result = await res.json();

    if (result.status === true) {

      const rowsData = result.data.map((invoice, index) => ({
        id: invoice.id,
        sessionYear: invoice.sessionName || '',
      }));
      setRows(rowsData);
    }
  }

  useEffect(() => {
    handleRowdata();
  }, []);
  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{
          overflowX: "hidden",
        }}
      >
        <Sidebar Children={"Invoices"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box>
            <Nav pageName={"Invoices"} page={true} />
            <DataGrid
              rows={rows}
              columns={columns}
              slots={{ toolbar: GridToolbar }}
              initialState={{
                pagination: {
                  paginationModel: { page: 0, pageSize: 10 },
                },
              }}
              pageSizeOptions={[5, 10, 50]}
              checkboxSelection
            />
          </Box>

        </Grid>
      </Grid>
    </>
  )
}
