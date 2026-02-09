import { Box, Button, Grid, Card, CardContent, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Nav from './Nav';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useParams,Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

export default function GstReports() {
  const params = useParams();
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
                  
                 <Link to={'/gstReportDetail/'+params.row.sessionYear} >
                 {params.row.sessionYear}
                 </Link>
                
                 </>
              );
          },
          },
      ];

  const handleRowdata = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/gstReports/`);
      const result = await res.json();
      const rowsData = result.data.map((invoice, index) => ({
        id: invoice.id, 
        sessionYear: invoice.sessionName || '', 
    }));
  setRows(rowsData);
    } catch (error) {
      toast.error('Failed to load data');
    }
  };

  useEffect(() => {
    handleRowdata();
  }, []);

  return (
    <Grid container spacing={2} sx={{ overflowX: 'hidden' }}>
      <Sidebar Children={'GstReports'} />
      <Grid item xs={12} md={9} sx={{ backgroundColor: 'common.white', padding: 2 }}>
        <Nav pageName={'GstReports'} page={true} />
        <DataGrid
               rows={rows}
               columns={columns}
               slots={{ toolbar: GridToolbar }}
               initialState={{
                 pagination: {
                   paginationModel: { page: 0, pageSize: 10 },
                 },
               }}
               pageSizeOptions={[5, 10,50]}
               checkboxSelection
             />
      </Grid>
    </Grid>
  );
}
