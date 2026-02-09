import { Box, Button, Grid, Card, CardContent, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Nav from './Nav';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useParams,Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

export default function GstReportDetail() {
  const params = useParams();
   const [rows, setRows] = useState([]);
   const [registeredSalesrows, setRegisteredSalesRows] = useState([]);
   const [unregisteredSalesrows, setUnregisteredSalesRows] = useState([]);
   const [purchaseInvoiceRows, setPurchaseInvoiceRows] = useState([]);
   const salesTotalSubtotal = rows.reduce((acc, curr) => acc + Number(curr.subTotal || 0), 0);
const salesTotalGst = rows.reduce((acc, curr) => acc + Number(curr.totalGst || 0), 0);
const salesTotalGrand = rows.reduce((acc, curr) => acc + Number(curr.grandTotal || 0), 0);
   const registeredSalesTotalSubtotal = registeredSalesrows.reduce((acc, curr) => acc + Number(curr.subTotal || 0), 0);
const registeredSalesTotalGst = registeredSalesrows.reduce((acc, curr) => acc + Number(curr.totalGst || 0), 0);
const registeredSalesTotalGrand = registeredSalesrows.reduce((acc, curr) => acc + Number(curr.grandTotal || 0), 0);
   const unregisteredSalesTotalSubtotal = unregisteredSalesrows.reduce((acc, curr) => acc + Number(curr.subTotal || 0), 0);
const unregisteredSalesTotalGst = unregisteredSalesrows.reduce((acc, curr) => acc + Number(curr.totalGst || 0), 0);
const unregisteredSalesTotalGrand = unregisteredSalesrows.reduce((acc, curr) => acc + Number(curr.grandTotal || 0), 0);
   const totalSubtotal = purchaseInvoiceRows.reduce((acc, curr) => acc + Number(curr.subTotal || 0), 0);
const totalGst = purchaseInvoiceRows.reduce((acc, curr) => acc + Number(curr.gstTotal || 0), 0);
const totalGrand = purchaseInvoiceRows.reduce((acc, curr) => acc + Number(curr.grandTotal || 0), 0);
const [taxCollected,setTaxCollected] = useState(null);
const [sGstCollected,setSGstCollected] = useState(null);
const [cGstCollected,setCGstCollected] = useState(null);
const [iGstCollected,setIGstCollected] = useState(null);
const [subTotal,setSubTotal] = useState(null);
const [itcCollected,setItcCollected] = useState(null);
const [monthsData,setMonthsData] = useState([]);
const [quarterlyData,setQuarterlyData] = useState([]);
const [annuallyData,setAnnuallyData] = useState([]);

    
      const columns = [
          { field: 'invoiceNumber', headerName: 'Invoice Number', width: 80 },
          { field: 'date', headerName: 'Date', width: 100 },
          { field: 'cGst', headerName: 'CGST', width: 100 },
          { field: 'sGst', headerName: 'SGST', width: 100 },
          { field: 'iGst', headerName: 'IGST', width: 100 },
          { field: 'gstNumber', headerName: 'Gst Number', width: 200 },
          { field: 'subTotal', headerName: 'Sub Total', width: 100 },
          { field: 'totalGst', headerName: 'Total Tax ', width: 100 },
          { field: 'grandTotal', headerName: 'Total Amount', width: 100 },
          
      ];
      const purchaseInvoices = [
        { field: 'id', headerName: 'Serial No ', width: 100 },
          { field: 'invoiceNumber', headerName: 'Invoice Number', width: 80 },
          { field: 'buyerName', headerName: 'Buyer Name', width: 200 },
          { field: 'gstNumber', headerName: 'Gst Number', width: 200 },
          { field: 'date', headerName: 'Date', width: 100 },
          { field: 'mobileNumber', headerName: 'Mobile Number', width: 100 },
          { field: 'cGst', headerName: 'CGST', width: 100 },
          { field: 'sGst', headerName: 'SGST', width: 100 },
          { field: 'iGst', headerName: 'IGST', width: 100 },
          { field: 'subTotal', headerName: 'Sub Total', width: 100 },
          { field: 'gstTotal', headerName: 'Total Tax ', width: 100 },
          { field: 'grandTotal', headerName: 'Total Amount', width: 100 },
          
      ];

  const handleRowdata = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/gstReportDetail/${params.title}`);
      const result = await res.json();
      setMonthsData(result.monthsData);
      const rowsData = result.aprilReport.map((aprilReport, index) => ({
        invoiceNumber: aprilReport.invoiceNumber, 
        id: index+1, 
        date: aprilReport.date || '', 
        cGst: aprilReport.cGstTax || '', 
        sGst: aprilReport.sGstTax || '', 
        iGst: aprilReport.iGstTax || '', 
        gstNumber: aprilReport.gstNumber || '', 
        subTotal: aprilReport.subTotal || '', 
        totalGst: aprilReport.totalGst || '', 
        grandTotal: aprilReport.grandTotal || '' 
    }));
      
     
    
  setRows(rowsData);

    } catch (error) {
      toast.error('Failed to load data');
    }
  };
  const { sessionYear } = useParams();

  useEffect(() => {
    handleRowdata();
  }, []);

  return (
    <Grid container spacing={2} sx={{ overflowX: 'hidden' }}>
    <Sidebar Children={'Report Detail'} />
    <Grid item xs={12} md={9} sx={{ backgroundColor: 'common.white', padding: 2 }}>
      <Nav pageName={'Report Detail'} page={true} />
  
      {/* 💰 Tax Report Summary */}
     
       {
        monthsData.map((data)=>(
          <Box sx={{ my: 3, p: 3, border: '2px solid teal', borderRadius: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'teal' }}>
            {data.monthName} GST R1 B2B Report
          </Typography>
          <DataGrid
          sx={{ height: 'auto' }}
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
    
        <Box display="flex" justifyContent="flex-end" p={2} gap={4}>
          <Typography variant="subtitle1"><strong>Sub Total:</strong> ₹{salesTotalSubtotal.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Total GST:</strong> ₹{salesTotalGst.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Grand Total:</strong> ₹{salesTotalGrand.toFixed(2)}</Typography>
        </Box>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'teal' }}>
            April GST R1 B2C Report
          </Typography>
          <DataGrid
          sx={{ height: 'auto' }}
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
    
        <Box display="flex" justifyContent="flex-end" p={2} gap={4}>
          <Typography variant="subtitle1"><strong>Sub Total:</strong> ₹{registeredSalesTotalSubtotal.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Total GST:</strong> ₹{registeredSalesTotalGst.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Grand Total:</strong> ₹{registeredSalesTotalGrand.toFixed(2)}</Typography>
        </Box>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'teal' }}>
            April GST 2B Report
          </Typography>
          <DataGrid
          sx={{ height: 'auto' }}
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
    
        <Box display="flex" justifyContent="flex-end" p={2} gap={4}>
          <Typography variant="subtitle1"><strong>Sub Total:</strong> ₹{registeredSalesTotalSubtotal.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Total GST:</strong> ₹{registeredSalesTotalGst.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Grand Total:</strong> ₹{registeredSalesTotalGrand.toFixed(2)}</Typography>
        </Box>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'teal' }}>
            April GST 3B Report
          </Typography>
          <DataGrid
          sx={{ height: 'auto' }}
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
    
        <Box display="flex" justifyContent="flex-end" p={2} gap={4}>
          <Typography variant="subtitle1"><strong>Sub Total:</strong> ₹{registeredSalesTotalSubtotal.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Total GST:</strong> ₹{registeredSalesTotalGst.toFixed(2)}</Typography>
          <Typography variant="subtitle1"><strong>Grand Total:</strong> ₹{registeredSalesTotalGrand.toFixed(2)}</Typography>
        </Box>
          
        
        </Box>
        ))
       }
 
  
    </Grid>
  </Grid>
  
  );
}
