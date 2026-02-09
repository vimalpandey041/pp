import { Box, Button, Grid, Card, CardContent, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Nav from './Nav';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

export default function BuyerDetail() {
  const params = useParams();
  const [buyerData, setBuyerData] = useState(null);
  const [totalPurchase, setTotalPurchase] = useState(null);
  const [totalTax, setTotalTax] = useState(null);
  const [yearWiseData, setYearWiseData] = useState([]);
  const [itemWiseData, setItemWiseData] = useState([]);
  const [totalInvoicesData, setTotalInvoicesData] = useState([]);
  const [allItemsData, setAllItemsData] = useState([]);

  const handleRowdata = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/buyerDetail/${params.id}`);
      const result = await res.json();
      setBuyerData(result.data);
      setTotalPurchase(result.grandTotal);
      setTotalTax(result.totalTax);
      setYearWiseData(result.invoicesYearwise);
      setItemWiseData(result.ordersYearwise);
      setTotalInvoicesData(result.invoices);
      setAllItemsData(result.orders);
    } catch (error) {
      toast.error('Failed to load data');
    }
  };

  useEffect(() => {
    handleRowdata();
  }, []);

  const columns = [
    { field: 'id', headerName: 'Serial No ', width: 100 },
    { field: 'year', headerName: 'Year', width: 100 },
    { field: 'subTotal', headerName: 'Sub Total', width: 150 },
    { field: 'totalTax', headerName: 'Total Tax', width: 150 },
    { field: 'totalPurchase', headerName: 'Total Purchase', width: 150 },
  ];
  const totalInvoices = [
    { field: 'id', headerName: 'Serial No ', width: 100 },
    { field: 'sessionName', headerName: 'Year', width: 100 },
    { field: 'invoiceNumber', headerName: 'Invoice No', width: 100 },
    { field: 'date', headerName: 'Date', width: 100 },
    { field: 'subTotal', headerName: 'Sub Total', width: 150 },
    { field: 'totalGst', headerName: 'Total Tax', width: 150 },
    { field: 'grandTotal', headerName: 'Total Purchase', width: 150 },
  ];
  const itemColumn = [
    { field: 'id', headerName: 'Serial No ', width: 100 },
    { field: 'invoiceNumber', headerName: 'Invoice Number', width:150 },
    { field: 'sessionName', headerName: 'Session', width: 100 },
    { field: 'itemName', headerName: 'Item Name', width: 250 },
    { field: 'hsnCode', headerName: 'Hsn Code', width: 100 },
    { field: 'quantity', headerName: 'Quantity', width: 100 },
    { field: 'price', headerName: 'Price', width: 100 },
  ];
  const allItemColumn = [
    { field: 'id', headerName: 'Serial No ', width: 100 },
    { field: 'invoiceNumber', headerName: 'Invoice Number', width:150 },
    { field: 'sessionName', headerName: 'Session', width: 100 },
    { field: 'itemName', headerName: 'Item Name', width: 250 },
    { field: 'hsnCode', headerName: 'Hsn Code', width: 100 },
    { field: 'quantity', headerName: 'Quantity', width: 100 },
    { field: 'price', headerName: 'Price', width: 100 },
  ];

  return (
    <Grid container spacing={2} sx={{ overflowX: 'hidden' }}>
      <Sidebar Children={'Buyer Detail'} />
      <Grid item xs={12} md={9} sx={{ backgroundColor: 'common.white', padding: 2 }}>
        <Nav pageName={'Buyer Detail'} page={true} />
        {buyerData && (
          <Box sx={{ display: 'flex', gap: 2, marginBottom: 2 }}>
           
            <Card sx={{ flex: 1 }}>
              <CardContent>
              <Typography variant='h6'sx={{ fontWeight: 'bold' }} >
  {buyerData.gstNumber.replace(/\b\w/g, (char) => char.toUpperCase())}
</Typography>
              <Typography variant='h2'sx={{ fontWeight: 'bold' }} >
  {buyerData.buyerName.replace(/\b\w/g, (char) => char.toUpperCase())}
</Typography>
              <Typography variant='h6'>
  {buyerData.address.replace(/\b\w/g, (char) => char.toUpperCase())}{' , '}{buyerData.city.replace(/\b\w/g, (char) => char.toUpperCase())}{' ('}{buyerData.state.replace(/\b\w/g, (char) => char.toUpperCase())}{') '}
</Typography>

              </CardContent>
            </Card>
          </Box>
        )}
        {buyerData && (
          <Box sx={{ display: 'flex', gap: 2, marginBottom: 2 }}>
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant='h6'>Total Purchase</Typography>
                <Typography variant='h4'>₹ {totalPurchase}</Typography>
              </CardContent>
            </Card>
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant='h6'>Total Tax</Typography>
                <Typography variant='h4'>₹ {totalTax}</Typography>
              </CardContent>
            </Card>
          </Box>
        )}

       
        {/* Total Invoices-wise Purchase History */}
        <Box sx={{ height: 300, marginBottom: 2,marginTop:8 }}>
          <Typography variant='h6' gutterBottom>Total Invoices Purchase History</Typography>
          <DataGrid
  rows={totalInvoicesData.map((row, index) => ({ ...row, id: index + 1 }))} 
  columns={totalInvoices} 
  components={{ Toolbar: GridToolbar }} 
  initialState={{
    pagination: {
      paginationModel: { page: 0, pageSize: 10 },
    },
  }}
  pageSizeOptions={[5, 10,50,100,500]}
/>

        </Box>


         {/* Year-wise Purchase History */}
         <Box sx={{ height: 300, marginBottom: 2,marginTop:8 }}>
          <Typography variant='h6' gutterBottom>Year - Wise Purchase History</Typography>
          <DataGrid
  rows={yearWiseData.map((row, index) => ({ ...row, id: index + 1 }))} 
  columns={columns} 
  components={{ Toolbar: GridToolbar }} 
  initialState={{
    pagination: {
      paginationModel: { page: 0, pageSize: 10 },
    },
  }}
  pageSizeOptions={[5, 10,50,100,500]}
/>

        </Box>


        {/* Item-wise Purchase History */}
        <Box sx={{ height: 500, marginBottom: 2,marginTop:8 }}>
          <Typography variant='h6' gutterBottom>Item - Wise Purchase History</Typography>
          <DataGrid
  rows={itemWiseData.map((row, index) => ({ ...row, id: index + 1 }))} 
  columns={itemColumn} 
  components={{ Toolbar: GridToolbar }} 
  initialState={{
    pagination: {
      paginationModel: { page: 0, pageSize: 10 },
    },
  }}
  pageSizeOptions={[5, 10,50,100,500]}
/>

        </Box>



        {/* All Item Purchase History */}
        <Box sx={{ height: 500, marginBottom: 2,marginTop:8 }}>
          <Typography variant='h6' gutterBottom>All Items Purchase History</Typography>
          <DataGrid
  rows={allItemsData.map((row, index) => ({ ...row, id: index + 1 }))} 
  columns={allItemColumn} 
  components={{ Toolbar: GridToolbar }} 
  initialState={{
    pagination: {
      paginationModel: { page: 0, pageSize: 10 },
    },
  }}
  pageSizeOptions={[5, 10,50,100,500]}
/>

        </Box>
        

       
        
      </Grid>
    </Grid>
  );
}
