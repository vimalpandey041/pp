import React, { useEffect, useState } from "react";
import {
  Grid,
  Typography,
  Box,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  TextField,
  InputLabel,
  FormControl,
  FormControlLabel,
  Button,
  Select,
  MenuItem,
  Divider,
  InputAdornment,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";
import Sidebar from "./Sidebar";
import Nav from "./Nav";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {Add,Delete} from '@mui/icons-material';
export default function SalesInvoice() {
  const [itemId, setItemId] = React.useState(1);
  const [age, setAge] = React.useState('');
  const steps = ["Add Item", "Finish"];
  const navigate = useNavigate();
  const [session, setSession] = useState('');
  const [sessionData, setSessionData] = useState([]);
  const [organization, setOrganization] = useState('');
  const [organizationData, setOrganizationData] = useState([]);
  const [customer, setCustomer] = useState('');
  const [customerData, setCustomerData] = useState([]);
  const [item, setItem] = useState('');
  const [itemData, setItemData] = useState([]);
  const [hsnCode, setHsnCode] = useState('');
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState('');
  const [amount, setAmount] = useState(0);
  const [subTotal, setSubTotal] = useState(0);
  const [totalGst, setTotalGst] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);
  const [word, setWord] = useState(null);
  const [oldTax, setOldTax] = useState(0);
  const [cGst, setCGst] = useState(null);
  const [sGst, setSGst] = useState(null);
  const [iGst, setIGst] = useState(null);
  const [cGstTax, setCGstTax] = useState(null);
  const [sGstTax, setSGstTax] = useState(null);
  const [iGstTax, setIGstTax] = useState(null);
  const [local, setLocal] = useState(true);
  const [invoiceItems,setInvoiceItems] = useState([]);
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm();
    const convertNumberToWords = (number) => {
      const units = [
        "",
        "One",
        "Two",
        "Three",
        "Four",
        "Five",
        "Six",
        "Seven",
        "Eight",
        "Nine",
      ];
      const tens = [
        "",
        "Ten",
        "Twenty",
        "Thirty",
        "Forty",
        "Fifty",
        "Sixty",
        "Seventy",
        "Eighty",
        "Ninety",
      ];
      const teens = [
        "Ten",
        "Eleven",
        "Twelve",
        "Thirteen",
        "Fourteen",
        "Fifteen",
        "Sixteen",
        "Seventeen",
        "Eighteen",
        "Nineteen",
      ];
      const crore = "Crore";
      const lakh = "Lakh";
      const arab = "Arab";
      const currency = "Rupees";
      const paisa = "Paisa";
      
      if (number === 0) {
        return "Zero " + currency;
      }
  
      let words = "";
      
      if (number >= 1000000000) {
        words +=
          convertNumberToWords(Math.floor(number / 1000000000)) +
          " " +
          arab +
          " ";
        number %= 1000000000;
      }
      if (number >= 10000000) {
        words +=
          convertNumberToWords(Math.floor(number / 10000000)) + " " + crore + " ";
        number %= 10000000;
      }
  
      if (number >= 100000) {
        words +=
          convertNumberToWords(Math.floor(number / 100000)) + " " + lakh + " ";
        number %= 100000;
      }
  
      if (number >= 1000) {
        words += convertNumberToWords(Math.floor(number / 1000)) + " Thousand ";
        number %= 1000;
      }
  
      if (number >= 100) {
        words += convertNumberToWords(Math.floor(number / 100)) + " Hundred ";
        number %= 100;
      }
  
      if (number >= 20) {
        words += tens[Math.floor(number / 10)] + " ";
        number %= 10;
      } else if (number >= 10) {
        
        words += teens[number - 10] + " ";
        number = 0;
        
      }
  
      if (number > 0) {
        words += units[number] + " ";
      }
      const decimalPart = Math.round((number % 1) * 100);
      
      if (decimalPart > 0) {
        words += "and" + decimalPart + " " + paisa + "only ";
      }
      
     
      return words.trim() + " ";
    };
    
    

  const handleSessionChange = async(event) => {
    setSession(event.target.value);
    const res = await fetch('http://127.0.0.1:8000/api/salesInvoice/'+event.target.value,{
      method: 'GET'
    });

    const result = await res.json();

    if (result.status == true) {
      let num = parseInt(result.data.invoiceNumber, 10); // convert to number
      let nextId = (num + 1).toString().padStart(3, '0'); // pad with leading zeros
      setItemId(nextId);
    } else {
      setItemId('1');
    }
    


  };
  const handleOrganizationChange = (event) => {
    setOrganization(event.target.value);
   

  };
  const handleCustomerChange = (event) => {
    setCustomer(event.target.value);
    let customerId = event.target.value;
    let foundCustomer = customerData.find((data)=> data.customer_id == customerId);
    if(foundCustomer.state != 'Uttar Pradesh' ){
      setLocal(false);
    }
  };
  const handleItemChange = (event) => {
    setItem(event.target.value);
    let itemId = event.target.value;
    let foundItem = itemData.find(item => item.item_id == itemId);
    setHsnCode(foundItem.hsnCode);
    setPrice(foundItem.price);
    
    
  };

  const handlePriceChange = (e) => {
    setPrice(e.target.value);
    setAmount(quantity*e.target.value)
  }


  const handleQuantityChange = (event) =>{
    let quantity = event.target.value;
    setQuantity(quantity);
    setAmount(quantity*price);
  }
 
  const handleNext = async () => {
    const res = await fetch('http://127.0.0.1:8000/api/salesInvoice',{
        method: 'GET',
    });
    const result = await res.json();
    if(result.status === true){
        // const oldItemId = result.session[0].session_id;
        // setItemId(oldItemId + 1);
        setSessionData(result.data);
        setOrganizationData(result.organizations);
        setCustomerData(result.customers);
        setItemData(result.items);
    }
    
  
  };

  const handleInvoiceItems = () => {
    let items = itemData.find((data) => data.item_id == item);
    
    setInvoiceItems([
      ...invoiceItems,  
      {
        "id": invoiceItems.length + 1,
        "item_id": items.item_id,
        "itemName": items.itemName,
        "hsnCode": hsnCode,
        "price": price,
        "quantity": quantity,
        "amount": amount
      }
    ]);
    
    setSubTotal(subTotal+ amount);
    setItem(null);
    setHsnCode('');
    setQuantity('');
    setPrice('');
    setAmount('');
    
  };

  const handleCgstGstTax = (e) =>{
    setCGst(e.target.value);
    let tax = (subTotal*e.target.value)/100
    setOldTax(tax);
    setTotalGst(tax);
    setGrandTotal(subTotal+tax);
    setCGstTax(tax);
  }
  const handleSgstGstTax = (e) =>{
    setSGst(e.target.value);
    let tax = (subTotal*e.target.value)/100
    setTotalGst(tax+oldTax);
    setGrandTotal(Math.round(subTotal+tax+oldTax));
    handleWord(Math.round(subTotal+tax+oldTax));
    setSGstTax(tax);
   
  }
  const handleIgstGstTax = (e) =>{
    setIGst(e.target.value);
    let tax = (subTotal*e.target.value)/100
    setTotalGst(tax);
    setGrandTotal(Math.round(subTotal+tax));
    handleWord(Math.round(subTotal+tax));
    setIGstTax(tax);
 
    
  }

  const handleDeleteInvoiceItem = (id) =>{
   if(window.confirm('Are You Sure Want To Delete?')){
    let item = invoiceItems.find((data)=> data.id == id);
    const newInvoicedata = invoiceItems.filter((data)=> data.id != item.id);
     setInvoiceItems(newInvoicedata);
   }
  }

  const handleWord = (total) =>{
    
    let inWord = convertNumberToWords(total)
    setWord(inWord+"Rupees Only /-");
  }
  

  const formSubmit = async (data) => {
    
    const customerNameNew = customerData.filter((data)=>data.customer_id == customer);
    const organization_id = organizationData.filter((data)=>data.organizationName == organization);
 
    
   const newdata =  {...data,
    "organizationName" : organization,
    "customerName" : customerNameNew[0].customerName,
    "invoiceNumber" : itemId,
    "subTotal" : subTotal,
    "sGst" : sGst,
    "cGst" : cGst,
    "iGst" : iGst,
    "sGstTax" : sGstTax,
    "cGstTax" : cGstTax,
    "iGstTax" : iGstTax,
    "totalGst" : totalGst,
    "grandTotal" : grandTotal,
    "invoices" : invoiceItems,
    "organization_id" : organization_id[0].organization_id,
    "customer_id" : customer,
    "mobileNumber" :customerNameNew[0].mobileNumber,
    "address" : customerNameNew[0].address +' '+customerNameNew[0].city +' '+customerNameNew[0].state,
    "gstNumber":customerNameNew[0].gstNumber,
    "word" : word


   };

    const res = await fetch('http://127.0.0.1:8000/api/salesInvoice',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newdata)
    });
    const result = await res.json();
    if(result.status === true){
        navigate('/invoices');
        toast('Invoice added successfully');
    }
    else{
        toast('Failed to add Invoice');
    }
    
    
  }

  useEffect(()=>{
    handleNext();
  },[]);
  useEffect(() => {
    if (organizationData.length === 1) {
      setOrganization(organizationData[0].organizationName);
    }
  }, [organizationData]);
  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{
          overflowX: "hidden",
        }}
      >
        <Sidebar Children={"Sales Invoice"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box component={"form"} onSubmit={handleSubmit(formSubmit)} sx={{}}>
            <Nav pageName={"Sales Invoice"} page={true} />

            <Box>
              <Typography
                varient="h2"
                align="center"
                sx={{
                  fontWeight: "bold",
                  fontSize: {
                    sm: 40,
                  },
                  color: "primary.main",
                  display: {
                    xs: "none",
                    sm: "block",
                  },
                }}
              >
                Sales Invoice
              </Typography>
              <Stepper
                sx={{
                  color: "warning.main",
                  display: {
                    xs: "none",
                    sm: "flex",
                  },
                }}
                alternativeLabel
              >
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>
            <Card
              sx={{
                mx: {
                  xs: -3,
                  sm: 2,
                },
                mt: 2,
                width: {
                  xs: 300,
                  sm: "auto",
                },
                display: {
                  xs: "flex",
                  sm: "block",
                },
                flexDirection: {
                  xs: "column",
                  sm: "row",
                },
                justifyContent: {
                  xs: "center",
                  sm: "center",
                },
                alignItems: {
                  xs: "start",
                  sm: "center",
                },
              }}
            >
              <CardHeader
                title="Sales Invoice"
                sx={{
                  backgroundColor: "primary.dark",
                  color: "common.white",
                  borderRadius: 2,
                  width: {
                    xs: 270,
                    sm: "auto",
                  },
                  mt: {
                    xs: 3,
                    sm: 0,
                  },
                }}
              />
              <CardContent sx={{ my: 2 }}>
              <FormControl
                
  sx={{
    mx: {
      xs: -2,
      sm: 0,
    },
    width:{
       xs:'32%'
    },
    my:2
  }}
>
<InputLabel id="session-label">Session</InputLabel>
<Select
  id="session"
  value={session}
  {...register('session')}
  label="Session"
  onChange={handleSessionChange}
>
  {sessionData.map((data) => (
    <MenuItem key={data.session_id} value={data.session_id}>
      {data.sessionName}
    </MenuItem>
  ))}
</Select>
</FormControl>
              <FormControl
                
  sx={{
    mx: {
      xs: -2,
      sm: 2,
    },
    width:{
      xs:'32%'
    },
    my:2
  }}
>
<InputLabel id="organization-label">Select Organization</InputLabel>
  <Select
    
    id="organizationName"
    value={organization} 
    {...register('organizationName')}
    label="Select Organization"
    onChange={handleOrganizationChange}
  >
   
    {organizationData.map((data) => (
      <MenuItem key={data.organization_id} selected value={data.organizationName}>
        {data.organizationName}
      </MenuItem>
    ))}
  </Select>
</FormControl>
              <FormControl
                
  sx={{
    mx: {
      xs: -2,
      sm: 0,
    },
    width:{
       xs:'32%'
    },
    my:2
  }}
>
<InputLabel id="customer-label">Select Customer</InputLabel>
  <Select
    
    id="customerName"
    value={customer} 
    {...register('customerName')}
    label="Select Customer"
    onChange={handleCustomerChange}
  >
   
    {customerData.map((data) => (
      <MenuItem key={data.customer_id} value={data.customer_id}>
      <span style={{ fontWeight: 'bold', color: '#1976d2' }}>{data.customerName}</span>
      <span style={{ fontWeight: 'bold', color: '#388e3c' }}> &nbsp;{' || '}&nbsp; {data.address}</span>
      <span style={{ fontWeight: 'bold', color: '#f57c00' }}>&nbsp;{' || '}&nbsp; {data.gstNumber}</span>
    </MenuItem>
    
    ))}
  </Select>
</FormControl>
                <FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                    width:{
                      xs:'48%'
                    }
                  }}
                >
                    
                  <TextField
                    required
                    id="invoiceNumber"
                    name="invoiceNumber"
                    label="Invoice No"
                    value={itemId}
                    InputProps={{
                      readOnly: true,
                    }}
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 2,
                    },
                    width:{
                      xs:'48%'
                    }
                  }}
                >
                    
                  <TextField
                    required
                    id="date"
                    name="date"
                   {...register('date')}
                    
                   
                    type="date"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>

                <Divider sx={
                  {
                    borderColor:'primary.dark',
                    borderBottomWidth:2,
                    my:2
                  }
                } />
                <Box>
                 
                <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Action</TableCell>
            <TableCell>Item Name</TableCell>
            <TableCell align="right">HSN CODE</TableCell>
            <TableCell align="right">Quantity</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="right">Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {invoiceItems.map((invoiceItem) => (
            <TableRow
              key={invoiceItem.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align="left">
                <Delete 
              sx={{
                cursor:'pointer',
                color: 'warning.dark'
              }}
              onClick={()=>handleDeleteInvoiceItem(invoiceItem.id)}
              /></TableCell>
              <TableCell component="th" scope="row">
                {invoiceItem.itemName}
              </TableCell>
              <TableCell align="right">{invoiceItem.hsnCode}</TableCell>
              <TableCell align="right">{invoiceItem.quantity}</TableCell>
              <TableCell align="right">{invoiceItem.price}</TableCell>
              <TableCell align="right">{invoiceItem.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
                </Box>

                <Box 
                sx={
                  {
                    display:'flex',
                    justifyContent:'center',
                    alignItems:'center'
                  }
                }
                >
{
  (item) ? <Add

  onClick={handleInvoiceItems}
  
  sx={
    {
      cursor:'pointer',
      fontSize:32,
      color:'primary.dark'
    }
  }
  /> : null
}
                <FormControl
                
  sx={{
    mx: {
      xs: -2,
      sm: 0,
    },
    width:{
       xs:'25%'
    },
    my:2
  }}
>
<InputLabel id="customer-label">Select Item</InputLabel>
  <Select
    
    id="itemName"
    value={item} 
    {...register('itemName')}
    label="Select Item"
    onChange={handleItemChange}
  >
   
    {itemData.map((data) => (
      <MenuItem key={data.item_id} value={data.item_id}>
        {data.itemName}
      </MenuItem>
    ))}
  </Select>
</FormControl>
<FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 2,
                    },
                    width:{
                      xs:'20%'
                    }
                  }}
                >
                    
                  <TextField
                    
                    id="hsnCode"
                    name="hsnCode"
                    label="Hsn Code"
                    value={hsnCode}
                   
                    
                   
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>
<FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                    width:{
                      xs:'20%'
                    }
                  }}
                >
                    
                  <TextField
                    
                    id="quantity"
                    name="quantity"
                    label="Quantity"
                    onChange={handleQuantityChange}
                    value={quantity}
                   
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>
<FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 2,
                    },
                    width:{
                      xs:'20%'
                    }
                  }}
                >
                    
                  <TextField
                    
                    id="price"
                    name="price"
                    label="Price"
                    value={price}
                    onChange={handlePriceChange}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">₹</InputAdornment>
                      ),
                    }}
                   
                    
                   
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>
<FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0
                    },
                    width:{
                      xs:'20%'
                    }
                  }}
                >
                    
                  <TextField
                    
                    id="amount"
                    name="amount"
                    value={amount}
                    placeholder="Amount"

                    InputProps={{
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">₹</InputAdornment>
                      ),
                    }}
                   
                    
                   
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>

                </Box>
                <Box 
                sx={
                  {
                    display:'flex',
                    justifyContent:'end',
                    alignItems:'end',
                    flexDirection:"column"
                  }
                }
                >

               
<FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0
                    },
                    width:{
                      xs:'30%'
                    }
                  }}
                >
                  
                    
                  <TextField
                    required
                    id="subTotal"
                    name="subTotal"
                    value={subTotal}
                    placeholder="Sub Total"
                    InputProps={{
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">₹</InputAdornment>
                      ),
                    }}
                   
                    
                   
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>
{
  (local) ? 
  <>
  <FormControl
                  
  sx={{
    mx: {
      xs: -2,
      sm: 0
    },
    width:{
      xs:'30%'
    }
  }}
>
    
  <TextField
    required
    id="cGst"
    name="cGst"
    label="CGST"
    value={cGst}
    onChange={handleCgstGstTax}
    InputProps={{
     
      startAdornment: (
        <InputAdornment position="start">%</InputAdornment>
      ),
    }}
   
    
   
    type="text"
    size="normal"
    
    sx={{ my: 1 }}
  />
</FormControl>


<FormControl
  
  sx={{
    mx: {
      xs: -2,
      sm: 0
    },
    width:{
      xs:'30%'
    }
  }}
>
    
  <TextField
    required
    id="sGst"
    name="sGst"
    label="SGST"
    onChange={handleSgstGstTax}
    value={sGst}
    InputProps={{
     
      startAdornment: (
        <InputAdornment position="start">%</InputAdornment>
      ),
    }}
   
    
   
    type="text"
    size="normal"
    
    sx={{ my: 1 }}
  />
</FormControl>
</>
 : 
 <FormControl
  
  sx={{
    mx: {
      xs: -2,
      sm: 0
    },
    width:{
      xs:'30%'
    }
  }}
>
    
  <TextField
    required
    id="iGst"
    name="iGst"
    label="IGST"
    value={iGst}
    onChange={handleIgstGstTax}
    InputProps={{
     
      startAdornment: (
        <InputAdornment position="start">%</InputAdornment>
      ),
    }}
   
    
   
    type="text"
    size="normal"
    
    sx={{ my: 1 }}
  />
</FormControl>
}
<FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0
                    },
                    width:{
                      xs:'30%'
                    }
                  }}
                >
                    
                  <TextField
                    required
                    id="totalGst"
                    name="totalGst"
                    label="Total Gst"
                    value={totalGst}
                    InputProps={{
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">₹</InputAdornment>
                      ),
                    }}
                   
                    
                   
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>
<FormControl
                  
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0
                    },
                    width:{
                      xs:'30%'
                    }
                  }}
                >
                    
                  <TextField
                    required
                    id="grandTotal"
                    name="grandTotal"
                    label="Grand Total"
                    value={grandTotal}
                    InputProps={{
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">₹</InputAdornment>
                      ),
                    }}
                   
                    
                   
                    type="text"
                    size="normal"
                    
                    sx={{ my: 1 }}
                  />
                </FormControl>
{word}

                </Box>
               
              </CardContent>
              <CardActions
                sx={{ display: "flex", justifyContent: "center", mb: 4 }}
              >
                <Button type="submit" variant="outlined">
                  Add Invoice
                </Button>
                <Button variant="outlined" sx={{ color: "warning.main" }}>
                  Reset
                </Button>
              </CardActions>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}
