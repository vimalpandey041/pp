import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid,GridToolbar } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function Sessions() {

   const params = useParams();
   const navigate = useNavigate();
    const [rows, setRows] = useState([
  
    ]);
        
    const columns = [
        { field: 'id', headerName: 'ID', width: 150 },
        { field: 'sessionYear', headerName: 'Session Year', width: 600 },
        {
          field: 'action',
          headerName: 'Action',
          width: 150,
          renderCell: (params) => {
            return (
               <>
                
               <Link onClick={()=>handleDelete(params.id)} >
               <DeleteIcon/>
               </Link>
              
               </>
            );
        },
        },
    ];

   const handleDelete = async(id) =>{
    if(window.confirm("Are you sure you want to delete this")){
        const res = await fetch('http://127.0.0.1:8000/api/session/'+id,{
            method: 'DELETE',
        });
        const result = await res.json();
        if(result.status === true){
            const newRows = rows.filter((b)=>b.id != id);
            setRows(newRows);
            navigate('/sessions');
            toast('Session deleted successfully');
    
        }
    }
   }

    
   
    
      const  handleRowdata = async()=>{
        const res = await fetch('http://127.0.0.1:8000/api/session',{
            method:'GET',
        });
        const result = await res.json();
       
        if(result.status === true){
        const rowsData = result.data.map((session, index) => ({
            id: session.session_id, 
            sessionYear: session.sessionName || '', 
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
        <Sidebar Children={"Sessions"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
            <Box>
            <Nav pageName={"Sessions"} page={true} />
            <DataGrid
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 10 },
          },
        }}
        pageSizeOptions={[5, 10,50,100,500]}
        checkboxSelection
      />
            </Box>
        
        </Grid>
      </Grid>
   </>
  )
}
