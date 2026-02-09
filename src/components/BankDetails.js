import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid } from '@mui/x-data-grid';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function BankDetails() {

   const params = useParams();
   const navigate = useNavigate();
    const [rows, setRows] = useState([
  
    ]);
        
    const columns = [
        { field: 'id', headerName: 'ID', width: 150 },
        { field: 'accountNumber', headerName: 'Account Number', width: 250 },
        { field: 'beneficiaryName', headerName: 'Beneficiary Name', width: 250 },
        { field: 'ifscCode', headerName: 'IFSC Code', width: 250 },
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
        const res = await fetch('http://127.0.0.1:8000/api/bankDetail/'+id,{
            method: 'DELETE',
        });
        const result = await res.json();
        if(result.status === true){
            const newRows = rows.filter((b)=>b.id != id);
            setRows(newRows);
            navigate('/BankDetails');
            toast('BankDetail deleted successfully');
    
        }
    }
   }

    
   
    
      const  handleRowdata = async()=>{
        const res = await fetch('http://127.0.0.1:8000/api/bankDetail',{
            method:'GET',
        });
        const result = await res.json();
       
        if(result.status === true){
            
        const rowsData = result.data.map((bankDetail, index) => ({
            id: bankDetail.id, 
            accountNumber: bankDetail.accountNumber || '', 
            beneficiaryName: bankDetail.beneficiaryName || '', 
            ifscCode: bankDetail.ifscCode || '', 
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
        <Sidebar Children={"Bank Details"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
            <Box>
            <Nav pageName={"Bank Details"} page={true} />
            <DataGrid
        rows={rows}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 5 },
          },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
      />
            </Box>
        
        </Grid>
      </Grid>
   </>
  )
}
