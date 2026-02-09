import { Box, Button, Grid, Card, CardContent, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Nav from './Nav';
import { DataGrid, GridToolbar } from '@mui/x-data-grid';
import { useParams,Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Bar } from 'react-chartjs-2';
import 'chart.js/auto';

export default function ReportDetail() {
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
const [monthlyData,setMonthlyData] = useState([]);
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
      const res = await fetch(`http://127.0.0.1:8000/api/reportDetail/${params.title}`);
      const result = await res.json();
      setTaxCollected(result.taxReportSales.taxCollected);
      
      setSGstCollected(result.taxReportSales.sGstCollected);
      setCGstCollected(result.taxReportSales.cGstCollected);
      setIGstCollected(result.taxReportSales.iGstCollected);
      setSubTotal(result.taxReportSales.subTotal);
      setItcCollected(result.taxReportPurchase.totalITC);
      setMonthlyData(result.monthlyReports);
      setQuarterlyData(result.quarterlyReports);
      setAnnuallyData(result.annualReport);

      const rowsData = result.salesInvoice.map((salesInvoice, index) => ({
        invoiceNumber: salesInvoice.invoiceNumber, 
        id: index+1, 
        date: salesInvoice.date || '', 
        cGst: salesInvoice.cGstTax || '', 
        sGst: salesInvoice.sGstTax || '', 
        iGst: salesInvoice.iGstTax || '', 
        gstNumber: salesInvoice.gstNumber || '', 
        subTotal: salesInvoice.subTotal || '', 
        totalGst: salesInvoice.totalGst || '', 
        grandTotal: salesInvoice.grandTotal || '' 
    }));
      const RegisteredSalesData = result.registeredSalesInvoice.map((registeredSalesInvoice, index) => ({
        invoiceNumber: registeredSalesInvoice.invoiceNumber, 
        id: index+1, 
        date: registeredSalesInvoice.date || '', 
        cGst: registeredSalesInvoice.cGstTax || '', 
        sGst: registeredSalesInvoice.sGstTax || '', 
        iGst: registeredSalesInvoice.iGstTax || '', 
        gstNumber: registeredSalesInvoice.gstNumber || '', 
        subTotal: registeredSalesInvoice.subTotal || '', 
        totalGst: registeredSalesInvoice.totalGst || '', 
        grandTotal: registeredSalesInvoice.grandTotal || '' 
    }));
      const UnregisteredSalesData = result.unregisteredSalesInvoice.map((unregisteredSalesInvoice, index) => ({
        invoiceNumber: unregisteredSalesInvoice.invoiceNumber, 
        id: index+1, 
        date: unregisteredSalesInvoice.date || '', 
        cGst: unregisteredSalesInvoice.cGstTax || '', 
        sGst: unregisteredSalesInvoice.sGstTax || '', 
        iGst: unregisteredSalesInvoice.iGstTax || '', 
        gstNumber: unregisteredSalesInvoice.gstNumber || '', 
        subTotal: unregisteredSalesInvoice.subTotal || '', 
        totalGst: unregisteredSalesInvoice.totalGst || '', 
        grandTotal: unregisteredSalesInvoice.grandTotal || '' 
    }));
      const purchaseInvoiceRowsData = result.purchaseInvoice.map((purchaseInvoices, index) => ({
        id: index+1, 
        invoiceNumber: purchaseInvoices.invoiceNumber, 
        buyerName: purchaseInvoices.buyerName || '', 
        date: purchaseInvoices.date || '', 
        cGst: purchaseInvoices.cGstTax || '', 
        sGst: purchaseInvoices.sGstTax || '', 
        iGst: purchaseInvoices.iGstTax || '', 
        mobileNumber: purchaseInvoices.mobileNumber || '', 
        gstNumber: purchaseInvoices.gstNumber || '', 
        subTotal: purchaseInvoices.subTotal || '', 
        gstTotal: purchaseInvoices.gstTotal || '', 
        grandTotal: purchaseInvoices.grandTotal || '' 
    }));
    setRegisteredSalesRows(RegisteredSalesData)
    setUnregisteredSalesRows(UnregisteredSalesData)
  setRows(rowsData);
  setPurchaseInvoiceRows(purchaseInvoiceRowsData);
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
      <Box sx={{ my: 3, p: 3, border: '2px solid orange', borderRadius: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'orange' }}>
          Tax Report Summary
        </Typography>
        <Typography>Sub Total: ₹ {subTotal != null ? subTotal.toFixed(2) : "0.00"}</Typography>
        <Typography>Total Tax Collected: ₹ {taxCollected != null ? taxCollected.toFixed(2) : "0.00"}</Typography>
        <Typography>ITC Collected: ₹ {itcCollected != null ? itcCollected.toFixed(2) : "0.00"}</Typography>
        <Typography>CGST Collected: ₹ {cGstCollected != null ? cGstCollected.toFixed(2) : "0.00"}</Typography>
        <Typography>SGST Collected: ₹ {sGstCollected != null ? sGstCollected.toFixed(2) : "0.00"}</Typography>
        <Typography>IGST Collected: ₹ {iGstCollected != null ? iGstCollected.toFixed(2) : "0.00"}</Typography>
        <Typography>Tax Remaning After ITC Claim: ₹ {taxCollected != null ? (taxCollected-itcCollected).toFixed(2) : "0.00"}</Typography>
      
      </Box>
  
      {/* 📅 Monthly GST Summary Section */}
<Box sx={{ my: 3, p: 3, border: '2px solid teal', borderRadius: 2 }}>
  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'teal' }}>
    Monthly GST Summary
  </Typography>

  <Grid container spacing={2}>
    {monthlyData.map((data) => (
      <Grid item xs={12} sm={6} md={3} key={data.month}>
        <Box sx={{ border: '1px solid #ccc', borderRadius: 2, p: 2, boxShadow: 2 }}>
        <Typography variant="h6" sx={{ color: 'teal' }}>{data.month}</Typography>
        <Typography>Sales: ₹ {(data.sales) != null ? (data.sales).toFixed(2) : "0.00"}</Typography>
        <Typography>Purchase: ₹ {(data.purchase) != null ? (data.purchase).toFixed(2) : "0.00"}</Typography>
        <Typography>Tax: ₹ {(data.tax) != null ? (data.tax).toFixed(2) : "0.00"}</Typography>
        <Typography>ITC: ₹ {(data.itc) != null ? (data.itc).toFixed(2) : "0.00"}</Typography>
        <Typography>B2B: {(data.b2b) != null ? (data.b2b) : "0"}</Typography>
        <Typography>B2C: {(data.b2c) != null ? (data.b2c) : "0"}</Typography>
        <Typography>Total Invoices: {data.totalInvoices}</Typography>
        <Typography>Total Purchases: {data.totalPurchases}</Typography>
        </Box>
      </Grid>
    ))}
  </Grid>
</Box>

  
<Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: 'purple' }}>
  Quarterly GST Summary
</Typography>
<Grid container spacing={2}>
  {quarterlyData.map((data) => (
    <Grid item xs={12} sm={6} md={3} key={data.quarter}>
      <Box sx={{ border: '1px solid #ccc', borderRadius: 2, p: 2, boxShadow: 2 }}>
        <Typography variant="h6" sx={{ color: 'purple' }}>{data.quarter}</Typography>
        <Typography>Sales: ₹ {(data.sales) != null ? (data.sales).toFixed(2) : "0.00"}</Typography>
        <Typography>Purchase: ₹ {(data.purchase) != null ? (data.purchase).toFixed(2) : "0.00"}</Typography>
        <Typography>Tax: ₹ {(data.tax) != null ? (data.tax).toFixed(2) : "0.00"}</Typography>
        <Typography>ITC: ₹ {(data.itc) != null ? (data.itc).toFixed(2) : "0.00"}</Typography>
        <Typography>B2B: {(data.b2b) != null ? (data.b2b) : "0"}</Typography>
        <Typography>B2C: {(data.b2c) != null ? (data.b2c) : "0"}</Typography>
        <Typography>Total Invoices: {data.totalInvoices}</Typography>
        <Typography>Total Purchases: {data.totalPurchases}</Typography>
      </Box>
    </Grid>
  ))}
</Grid>

  
      {/* 📈 Annual GST Summary */}
      <Box sx={{ my: 3, p: 3, border: '2px solid #4caf50', borderRadius: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2, color: '#4caf50' }}>
          Annual GST Summary {annuallyData.year}
        </Typography>
        
        <Typography>Sales: ₹ {(annuallyData.sales) != null ? (annuallyData.sales).toFixed(2) : "0.00"}</Typography>
        <Typography>Purchase: ₹ {(annuallyData.purchase) != null ? (annuallyData.purchase).toFixed(2) : "0.00"}</Typography>
        <Typography>Tax: ₹ {(annuallyData.tax) != null ? (annuallyData.tax).toFixed(2) : "0.00"}</Typography>
        <Typography>ITC: ₹ {(annuallyData.itc) != null ? (annuallyData.itc).toFixed(2) : "0.00"}</Typography>
        <Typography>B2B: {(annuallyData.b2b) != null ? (annuallyData.b2b) : "0"}</Typography>
        <Typography>B2C: {(annuallyData.b2c) != null ? (annuallyData.b2c) : "0"}</Typography>
        <Typography>Total Invoices: {annuallyData.totalInvoices}</Typography>
        <Typography>Total Purchases: {annuallyData.totalPurchases}</Typography>
      </Box>
  
      {/* 📊 Sales Report Section */}
      <Box sx={{
        height: 100,
        my: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        p: 2,
        border: '2px solid grey',
      }}>
        <Typography sx={{ fontWeight: 'bold', fontSize: 36, color: 'green' }}>
          Sales Report - {params.title}
        </Typography>
      </Box>
  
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


      {/* 📊 Registered Sales Report Section */}
      <Box sx={{
        height: 100,
        my: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        p: 2,
        border: '2px solid grey',
      }}>
        <Typography sx={{ fontWeight: 'bold', fontSize: 36, color: 'green' }}>
          Registered B2B Sales Report - {params.title}
        </Typography>
      </Box>
  
      <DataGrid
        sx={{ height: 'auto' }}
        rows={registeredSalesrows}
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

      {/* 📊 Unregistered Sales Report Section */}
      <Box sx={{
        height: 100,
        my: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        p: 2,
        border: '2px solid grey',
      }}>
        <Typography sx={{ fontWeight: 'bold', fontSize: 36, color: 'green' }}>
        Unregistered B2C Sales Report - {params.title}
        </Typography>
      </Box>
  
      <DataGrid
        sx={{ height: 'auto' }}
        rows={unregisteredSalesrows}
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
        <Typography variant="subtitle1"><strong>Sub Total:</strong> ₹{unregisteredSalesTotalSubtotal.toFixed(2)}</Typography>
        <Typography variant="subtitle1"><strong>Total GST:</strong> ₹{unregisteredSalesTotalGst.toFixed(2)}</Typography>
        <Typography variant="subtitle1"><strong>Grand Total:</strong> ₹{unregisteredSalesTotalGrand.toFixed(2)}</Typography>
      </Box>
  
      {/* 📦 Purchase Report Section */}
      <Box sx={{
        height: 100,
        my: 4,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        p: 2,
        border: '2px solid grey',
      }}>
        <Typography sx={{ fontWeight: 'bold', fontSize: 36, color: 'blue' }}>
          Purchase Report - {params.title}
        </Typography>
      </Box>
  
      <DataGrid
        sx={{ height: 'auto' }}
        rows={purchaseInvoiceRows}
        columns={purchaseInvoices}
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
        <Typography variant="subtitle1"><strong>Sub Total:</strong> ₹{totalSubtotal.toFixed(2)}</Typography>
        <Typography variant="subtitle1"><strong>Total GST:</strong> ₹{totalGst.toFixed(2)}</Typography>
        <Typography variant="subtitle1"><strong>Grand Total:</strong> ₹{totalGrand.toFixed(2)}</Typography>
      </Box>
    </Grid>
  </Grid>
  
  );
}
