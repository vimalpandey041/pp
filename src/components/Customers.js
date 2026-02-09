import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid,GridToolbar } from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function Customers() {

   const params = useParams();
   const navigate = useNavigate();
    const [rows, setRows] = useState([
  
    ]);
        
    const columns = [
        { field: 'id', headerName: 'ID', width: 70 },
        { 
          field: 'customerName', 
          headerName: 'Customer Name', 
          width: 200,
          renderCell: (params) => (
              <Link to={`/customerDetail/${params.row.id}`} style={{ textDecoration: 'none', color: 'blue' }}>
                  {params.row.customerName}
              </Link>
          )
      },
        {
          field: 'gstNumber',
          headerName: 'GST Number',
          width: 150,
        },
        {
          field: 'mobileNumber',
          headerName: 'Mobile Number',
          width: 150,
        },
        {
          field: 'state',
          headerName: 'State',
          width: 150,
        },
        {
          field: 'city',
          headerName: 'City',
          width: 150,
        },
        {
          field: 'action',
          headerName: 'Action',
          width: 150,
          renderCell: (params) => {
          
            return (
               <>
                <Link to={'/editCustomer/'+ params.row.key}  >
               <EditIcon/>
               </Link>
               &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
               <Link onClick={()=>handleDelete(params.row.key)} >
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
        const res = await fetch('http://127.0.0.1:8000/api/customer/'+id,{
            method: 'DELETE',
            headers:{
              'authorization' : `Bearer ${token}`
            }
        });
        const result = await res.json();
        if(result.status === true){
            const newRows = rows.filter((b)=>b.id != id);
            setRows(newRows);
            navigate('/customers');
            toast.success(result.message);
    
        }
        else{
          toast.error(result.message);
        }
    }
   }

    
   
    
      const  handleRowdata = async()=>{
        const token = localStorage.getItem('accessToken');
        const res = await fetch('http://127.0.0.1:8000/api/customer',{
            method:'GET',
            headers:{
              'Authorization': `Bearer ${token}`
            },
        });
        const result = await res.json();
       
      if(result.status === true){
        const rowsData = result.data.map((item, index) => ({
          id: index+1,
          key:item.customer_id,
          customerName: item.customerName || '', 
          gstNumber: item.gstNumber || '', 
          mobileNumber: item.mobileNumber || '', 
          state: item.state || '', 
          city: item.city || '',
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
        <Sidebar Children={"Customers"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
            <Box>
            <Nav pageName={"Customers"} page={true} />
            <DataGrid
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 50 },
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
