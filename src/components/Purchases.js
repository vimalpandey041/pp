import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid,GridToolbar } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function Purchases() {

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
                
               <Link to={'/Purchases/'+params.row.sessionYear} >
               {params.row.sessionYear}
               </Link>
              
               </>
            );
        },
        },
    ];
  

    
   
    
      const  handleRowdata = async()=>{
        const res = await fetch('http://127.0.0.1:8000/api/invoice',{
            method:'GET',
        });
        const result = await res.json();
       
        if(result.status === true){
            
        const rowsData = result.data.map((invoice, index) => ({
            id: invoice.id, 
            sessionYear: invoice.sessionName || '', 
        }));
      setRows(rowsData);
        }
      }

      useEffect(()=>{
        handleRowdata();
      },[]);
  return (
   <>
   <Grid
        container
        spacing={2}
        sx={{
          overflowX: "hidden",
        }}
      >
        <Sidebar Children={"Purchases"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
            <Box>
            <Nav pageName={"Purchases"} page={true} />
            <DataGrid
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 50 },
          },
        }}
        pageSizeOptions={[5, 10,20,50,100,500]}
        checkboxSelection
      />
            </Box>
        
        </Grid>
      </Grid>
   </>
  )
}
