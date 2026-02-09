import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid,GridToolbar } from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function Items() {

   const params = useParams();
   const navigate = useNavigate();
    const [rows, setRows] = useState([
  
    ]);
        
    const columns = [
        { field: 'id', headerName: 'ID', width: 70 },
        { field: 'itemName', headerName: 'Item Name', width: 200 },
        {
          field: 'hsnCode',
          headerName: 'HSN Code',
          width: 150,
        },
        {
          field: 'price',
          headerName: 'Price',
          width: 150,
        },
        {
          field: 'action',
          headerName: 'Action',
          width: 150,
          renderCell: (params) => {
            return (
               <>
                <Link to={'/editItem/'+ params.row.key}  >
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
    if(window.confirm("Are you sure you want to delete this")){
        const res = await fetch('http://127.0.0.1:8000/api/item/'+id,{
            method: 'DELETE',
        });
        const result = await res.json();
        if(result.status === true){
            const newRows = rows.filter((b)=>b.id != id);
            setRows(newRows);
            navigate('/items');
            toast('Item deleted successfully');
    
        }
    }
   }

    
   
    
      const  handleRowdata = async()=>{
        const res = await fetch('http://127.0.0.1:8000/api/item',{
            method:'GET',
        });
        const result = await res.json();
       
        if(result.status === true){
        const rowsData = result.data.map((item, index) => ({
            id: index+1, 
            key: item.item_id, 
            itemName: item.itemName || '', 
            hsnCode: item.hsnCode || '', 
            price: item.price || '', 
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
        <Sidebar Children={"Items"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
            <Box>
            <Nav pageName={"Items"} page={true} />
            <DataGrid
        rows={rows}
        columns={columns}
        slots={{toolbar:GridToolbar}}
        initialState={{
          pagination: {
            paginationModel: { page: 0, pageSize: 50 },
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
