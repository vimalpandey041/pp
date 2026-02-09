import { Box, Button, Grid } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import Nav from './Nav'
import { DataGrid,GridToolbar } from '@mui/x-data-grid';
import {Delete,InsertDriveFile,Person,DirectionsBus,AccountBalance,Edit} from '@mui/icons-material';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';


export default function InvoicePage() {

   const paramsNew = useParams();
   const navigate = useNavigate();
    const [rows, setRows] = useState([
  
    ]);

    const handleInvoiceDelete = async(invoiceNumber) =>{
            if(window.confirm('Are Your Want To Delete This Invoice?')){
                const res = await fetch('http://127.0.0.1:8000/api/invoice/'+paramsNew.title+'/'+invoiceNumber,{
                    method:'DELETE'
                });
                const result = await res.json();
                if(result.status == true){
                    const newData = rows.filter((data)=>data.invoiceNumber != invoiceNumber);
                setRows(newData);
                toast('Invoice Deleted Successfully');
                }
            }

    }
        
    const columns = [
        { field: 'id', headerName: 'ID', width: 50 },
        { field: 'invoiceNumber', headerName: 'Invoice No', width: 80 },
        { field: 'date', headerName: 'Date', width: 100 },
        { field: 'customerName', headerName: 'Customer Name', width: 120 },
        { field: 'gstNumber', headerName: 'Gst Number', width: 150 },
        { field: 'subTotal', headerName: 'Sub Total', width: 80 },
        { field: 'gstTax', headerName: 'Gst tax', width: 80 },
        { field: 'grandTotal', headerName: 'Total', width: 70 },
        {
          field: 'print',
          headerName: 'Print',
          width: 650,
          renderCell: (params) => {
            return (
               <>
                
               <Link
               to={'/PrintInvoice/'+paramsNew.title+'/'+'file/'+params.row.invoiceNumber}
               >

<InsertDriveFile
               sx={
                {
                    mx:2,
                    color:'primary.main',
                    cursor:'pointer'
                }
               }
               />
               </Link>
               <Link
               to={'/PrintInvoice/'+paramsNew.title+'/'+'customer/'+params.row.invoiceNumber}
               >
               <Person
               sx={
                {
                    mx:2,
                    color:'warning.main',
                    cursor:'pointer'
                }
               }
               />
                </Link>
                <Link
               to={'/PrintInvoice/'+paramsNew.title+'/'+'transport/'+params.row.invoiceNumber}
               >
               <DirectionsBus
               sx={
                {
                    mx:2,
                    color:'common.black',
                    cursor:'pointer'
                }
               }
               />
               </Link>
               <Link
               to={'/PrintInvoice/'+paramsNew.title+'/'+'ca/'+params.row.invoiceNumber}
               >
               <AccountBalance
               sx={
                {
                    mx:2,
                    color:'primary.dark',
                    cursor:'pointer'
                }

                
               }
               
               />
               </Link>
              
               <Delete
               onClick={()=>handleInvoiceDelete(params.row.invoiceNumber)}
               sx={
                {
                    mx:2,
                    color:'warning.dark',
                    cursor:'pointer'
                }
               }
               />
               
              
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
        const res = await fetch('http://127.0.0.1:8000/api/invoice/'+paramsNew.title,{
            method:'GET',
        });
        const result = await res.json();
       
        if(result.status === true){
        const rowsData = result.data.map((invoice, index) => ({
            id: invoice.id, 
            invoiceNumber: invoice.invoiceNumber || '', 
            date: invoice.date || '', 
            customerName: invoice.customerName || '', 
            gstNumber: invoice.gstNumber || '', 
            subTotal: invoice.subTotal || '', 
            gstTax: invoice.totalGst || '', 
            grandTotal: invoice.grandTotal || '', 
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
