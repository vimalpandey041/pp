import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid,GridToolbar} from "@mui/x-data-grid";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';




export default function Organizations() {

   const params = useParams();
   const navigate = useNavigate();
    const [rows, setRows] = useState([
  
    ]);
        
    const columns = [
        { field: 'id', headerName: 'ID', width: 70 },
        { field: 'organizationName', headerName: 'Organization Name', width: 200 },
        { field: 'ownerName', headerName: 'Owner Name', width: 130 },
        {
          field: 'gstNumber',
          headerName: 'GST Number',
          width: 150,
        },
        {
          field: 'mobileNumber',
          headerName: 'Mobile Number',
          width: 100,
        },
        {
          field: 'state',
          headerName: 'State',
          width: 120,
        },
        {
          field: 'city',
          headerName: 'City',
          width: 100,
        },
        {
          field: 'action',
          headerName: 'Action',
          width: 100,
          renderCell: (params) => {
            return (
               <>
                <Link to={'/editOrganization/'+ params.id}  >
               <EditIcon/>
               </Link>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
               <Link onClick={()=>handleDelete(params.id)} >
               <DeleteIcon/>
               </Link>
              
               </>
            );
        },
        },
    ];

   const handleDelete = async(id) =>{
    const token = localStorage.getItem('accessToken');
    if(window.confirm("Are you sure you want to delete this")){
        const res = await fetch('http://127.0.0.1:8000/api/organization/'+id,{
            method: 'DELETE',
            headers:{
              'authorization':`Bearer ${token}`
            }
        });
        const result = await res.json();
        if(result.status === true){
            const newRows = rows.filter((b)=>b.id != id);
            setRows(newRows);
            navigate('/organizations');
            toast.success(result.message);
           
    
        }
        else{
          toast.error(result.message);
        }
    }
   }

    
   
    
      const  handleRowdata = async()=>{

        const token = localStorage.getItem('accessToken');
        const res = await fetch('http://127.0.0.1:8000/api/organization',{
            method:'GET',
            headers:{
              'Authorization':  `Bearer ${token}`,
            }
        });
        const result = await res.json();
        const rowsData = result.data.map((item, index) => ({
            id: item.organization_id, 
            organizationName: item.organizationName || '', 
            ownerName: item.ownerName || '', 
            gstNumber: item.gstNumber || '', 
            mobileNumber: item.mobileNumber || '', 
            state: item.state || '', 
            city: item.city || '',
        }));
      setRows(rowsData);
      if(result.status){
        toast.success(result.message);
      } else {
        toast.error(result.message);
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
        <Sidebar Children={"Organizations"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
            <Box>
            <Nav pageName={"Organizations"} page={true} />
            <DataGrid
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
       
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10, 50, 100, 500]}
        checkboxSelection
      />
            </Box>
        
        </Grid>
      </Grid>
   </>
  )
}
