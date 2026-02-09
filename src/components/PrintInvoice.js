import { Delete } from '@mui/icons-material'
import { Box, Container, Grid, Paper, styled, Table, TableBody, TableCell, TableContainer, TableFooter, TableHead, TableRow, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import ramSignature from '../image/sign.png'

export default function PrintInvoice() {

    const params = useParams();

    const [invoiceItems, setInvoiceItems] = useState([]);
    const [invoices, setInvoices] = useState([]);
    const [sessionYear, setSessionYear] = useState([]);
    const [customer, setCustomer] = useState([]);
    const [type, setType] = useState([]);
    const [bankDetail, setBankDetail] = useState([]);
    const [state, setState] = useState([]);
    const [organization, setOrganization] = useState([]);
    const Item = styled(Paper)(({ theme }) => ({
        padding: theme.spacing(0),
        textAlign: 'center',
        color: theme.palette.text.secondary,
      }));
   

    const fetchData = async() =>{
        const res = await fetch('http://127.0.0.1:8000/api/PrintInvoice/'+params.title+'/'+params.type+'/'+params.id,{
            method: 'GET'
        });

        const result = await res.json();
        setInvoiceItems(result.orders);
        setOrganization(result.organization);
        setInvoices(result.data);
        setSessionYear(result.sessionYear);
        setCustomer(result.customer);
        setState(result.state);
        setBankDetail(result.bankDetail);
        setType(result.type);
    }

    useEffect(()=>{
         fetchData();
    },[]);
    useEffect(() => {
        setTimeout(() => {
            window.print();
        }, 1000); 
    }, []);

  return (
    <>
    <Typography 

    align='center'

    variant='h1'
    sx={{
        fontSize:65,
        fontWeight:'550',
        textTransform:'uppercase'
    }}
    >
        {organization.organizationName}
    </Typography>
    <Typography 

    align='center'

    variant='h3'
    sx={{
        fontSize:25,
        fontWeight:'550',
        my:0.5
    }}
    >
       {organization.address +' '+  organization.city +' '+ organization.state +' '+  organization.pincode}
    </Typography>
    <Typography 

    align='center'

    variant='h3'
    sx={{
        fontSize:22,
        fontWeight:'550',
        my:1
    }}
    >
        Phone No :- {organization.mobileNumber}
    </Typography>
    <Typography 

    align='center'

    variant='h3'
    sx={{
        fontSize:18,
        fontWeight:'550',
        my:1
    }}
    >
        GSTIN :- {organization.gstNumber} 
    </Typography>
    <Container maxWidth="xl" sx={
        {
            backgroundColor:'lightgray',
            height:60,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }
    } >
<Typography 

align='center'

variant='h3'
sx={{
    fontSize:30,
    fontWeight:'bold',
    my:1
}}
>
    TAX - INVOICE 
</Typography>

    </Container>
    <Container maxWidth="xl" sx={
        {
            backgroundColor:'common.black',
            height:30,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            my:2
        }
    } >
<Typography 

align='center'

variant='h3'
sx={{
    fontSize:18,
    fontWeight:'bold',
    my:1,
    color:'common.white'
}}
>
INVOICE DATE : {invoices.date}
</Typography>
<Typography 

align='center'

variant='h3'
sx={{
    fontSize:18,
    fontWeight:'bold',
    my:1,
    color:'common.white'
}}
>
INVOICE NO # {sessionYear} / {invoices.invoiceNumber} 
</Typography>

    </Container>
    <Container maxWidth="xl" sx={
        {
           
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            my:1
        }
    } >


<Grid container spacing={2}>
  <Grid item xs={1} 

  sx={{

   
  }}

  >
  <Typography 



variant='h3'
sx={{
    fontSize:18,
    fontWeight:'bold',
    my:1,
    color:'common.black'
}}
>
To:
</Typography>
  </Grid>
  <Grid item xs={11}
  sx={{
    
  }}
  alignContent={'end'}
 
  >
  <Grid container spacing={2}>
  <Grid item xs={3}

 display={'flex'}
 flexDirection={'column'}
 alignItems={'end'}
 sx={{
   
    px:1
 }}
  >
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    fontWeight:'bold',
    my:0.5,
    color:'common.black'
}}
>
Name:
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    fontWeight:'bold',
    my:0.5,
    color:'common.black'
}}
>
Address:
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    fontWeight:'bold',
    my:0.5,
    color:'common.black'
}}
>
Phone No:
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    fontWeight:'bold',
    my:0.5,
    color:'common.black'
}}
>
GSTIN:
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    fontWeight:'bold',
    my:0.5,
    color:'common.black'
}}
>
State:
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    fontWeight:'bold',
    my:0.5,
    color:'common.black'
}}
>
State Code:
</Typography>
  </Grid>
  <Grid item xs={9}
  display={'flex'}
  flexDirection={'column'}
  alignItems={'start'}
   sx={{
  
 }}
  >
    <Typography 



variant='h3'
sx={{
    fontSize:16,
    
    my:0.5,
    color:'common.black'
}}
>
{customer.customerName}
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    
    my:0.5,
    color:'common.black'
}}
>
{customer.address+', '+customer.city}
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    
    my:0.5,
    color:'common.black'
}}
>
{customer.mobileNumber}
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    
    my:0.5,
    color:'common.black'
}}
>
{customer.gstNumber}
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    
    my:0.5,
    color:'common.black'
}}
>
{customer.state}
</Typography>
 <Typography 



variant='h3'
sx={{
    fontSize:16,
    
    my:0.5,
    color:'common.black'
}}
>
{state.code}
</Typography>
  </Grid>
</Grid>
  </Grid>
</Grid>


    </Container>
    <TableContainer component={Paper}   >
      <Table sx={{ minWidth: 650,border:1 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell sx={{border:1 , my:0, py:0, fontWeight:'bold'}} >Sr. No.</TableCell>
            <TableCell sx={{border:1 , my:0, py:0, fontWeight:'bold'}} >Description</TableCell>
            <TableCell sx={{border:1 , my:0, py:0, fontWeight:'bold'}}  align="center">HSN CODE</TableCell>
            <TableCell sx={{border:1 , my:0, py:0, fontWeight:'bold'}}  align="center">Quantity</TableCell>
            <TableCell sx={{border:1 , my:0, py:0, fontWeight:'bold'}}  align="center">Rate</TableCell>
            <TableCell sx={{border:1 , my:0, py:0, fontWeight:'bold'}}  align="start">Taxable Value</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
        {invoiceItems.map((invoiceItem, index) => (
            <TableRow
              key={invoiceItem.id}
              sx={{ '&:last-child td, &:last-child th': { border: 1,py:0.5 } }}
            >
              <TableCell sx={{border:1, py:0.5}} align="left">
              {index+1}
               </TableCell >
              <TableCell component="th" sx={{border:1, py:0.5}} scope="row">
                {invoiceItem.itemName}
              </TableCell>
              <TableCell sx={{border:1, py:0.5}} align="center">{invoiceItem.hsnCode}</TableCell>
              <TableCell sx={{border:1, py:0.5}} align="center">{invoiceItem.quantity}</TableCell>
              <TableCell sx={{border:1, py:0.5}} align="center">{invoiceItem.price}</TableCell>
              <TableCell sx={{border:1, py:0.5}} align="start">₹ {invoiceItem.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter sx={{my:0.5}}  >
            <TableRow sx={{my:0.5}} >
                
                <TableCell sx={{fontWeight:'bold', fontSize:18,border:1,p:0.5, my:0.5, textAlign: 'end', color:'black'}} colSpan={5} >Total:-</TableCell>
                <TableCell sx={{fontWeight:'bold', fontSize:18,border:1,p:0.5, my:0.5, px:2, textAlign: 'start', color:'black'}} >₹ {invoices.subTotal}</TableCell>
            </TableRow>
        </TableFooter>
      </Table>
    </TableContainer>
    <Grid container spacing={0} sx={{
        m:0,p:0,
    }} >
            <Grid item xs={6}
           
             sx={{
                backgroundColor:'#f7f9fb',
                padding:'6px'
                
            }}
           
            >
            <Typography 



variant='h3'
align='center'
sx={{
    fontSize:20,
    fontWeight:'bold',
    color:'common.black',
}}
>
Total Invoice Amount in Words
</Typography>
                
            </Grid>
            <Grid item xs={6}
          display={'flex'}
          justifyContent={'center'}
          alignItems={'center'}

            sx={{
                backgroundColor:'#6d757e',
                padding:'6px'
                
                
                
            }}
            >
            <Typography 


variant='h3'
align='center'
sx={{
    fontSize:20,
    fontWeight:'bold',
    color:'common.white',
    
}}
>
Total Invoice Amount in Rupees
</Typography>
            </Grid>

        </Grid>

        <Grid container spacing={0}>
        <Grid item xs={12} sm={6} md={6}>
        <Item sx={{py:3.1, px:1}} >
        <Typography 



variant='h3'
align='center'
sx={{
    fontSize:20,
    fontWeight:'bold',
    color:'common.black',
}}
>
{invoices.word}
</Typography>
        </Item>
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <Item>
            <TableContainer>
                <TableBody>
                    <TableRow>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >CGST</TableCell>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >{invoices.cGst}%</TableCell>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >₹{(invoices.cGst * invoices.subTotal)/100 }</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >SGST</TableCell>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >{invoices.sGst}%</TableCell>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >₹{(invoices.sGst * invoices.subTotal)/100 }</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >IGST</TableCell>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >{invoices.iGst}%</TableCell>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >₹{(invoices.iGst * invoices.subTotal)/100 }</TableCell>
                    </TableRow>
                    <TableRow>
                      
                        <TableCell sx={{border:1,py:0.5, width:200, fontWeight:'bold'}} colSpan={2} align='center' >Grand Total</TableCell>
                        <TableCell sx={{border:1,py:0.5, width:200,fontWeight:'bold'}} >₹{invoices.grandTotal}</TableCell>
                    </TableRow>
                </TableBody>
            </TableContainer>
        </Item>
      </Grid>
        </Grid>
        <Grid container spacing={0}>
        <Grid item xs={12} sm={6} md={6}>
        <Item sx={{
            backgroundColor:'transparent',
            border:0
        }} >
        <TableContainer>
            <Table>
                <TableHead>
                   <TableRow>
                   <TableCell colSpan={2} align='center' sx={{border:1,py:0.2}} >Bank Detail</TableCell>
                   </TableRow>
                </TableHead>
                <TableBody>
                   <TableRow>
                   <TableCell  align='center' sx={{border:1,py:0.2, fontWeight:'bold'}} >Account No.</TableCell>
                   <TableCell  align='center' sx={{border:1,py:0.2, fontWeight:'bold'}} >{bankDetail.accountNumber}</TableCell>
                   </TableRow>
                   <TableRow>
                   <TableCell  align='center' sx={{border:1,py:0.2, fontWeight:'bold'}} >Beneficiary Name</TableCell>
                   <TableCell  align='center' sx={{border:1,py:0.2, fontWeight:'bold'}} >{bankDetail.beneficiaryName}</TableCell>
                   </TableRow>
                   <TableRow>
                   <TableCell  align='center' sx={{border:1,py:0.2, fontWeight:'bold'}} >IFSC Code</TableCell>
                   <TableCell  align='center' sx={{border:1,py:0.2, fontWeight:'bold'}} >{bankDetail.ifscCode}</TableCell>
                   </TableRow>
                </TableBody>
                <TableFooter>
                <TableRow>
                   <TableCell colSpan={2} align='center' sx={{border:1,py:0,color:'white',borderColor:'black',fontWeight:'bold', backgroundColor:'#6d757e'}} >Terms & Conditions :     E.&.O.E.</TableCell>
                   </TableRow>
                   <TableRow>
                   <TableCell colSpan={2} align='start' sx={{border:1,py:0,fontSize:9}} >1. GOODS ONCE SOLD WILL NOT BE TAKEN BACK OR EXCHANGE.</TableCell>
                   </TableRow>
                <TableRow>
                   <TableCell colSpan={2} align='start' sx={{border:1,py:0,fontSize:9}} >2. ALL DISPUTES ARE SUBJECT TO MATHURA JURISDICATION ONLY.</TableCell>
                   </TableRow>
                </TableFooter>
            </Table>
        </TableContainer>
        </Item>
      </Grid>
      <Grid item xs={12} sm={6} md={6}>
        <Item
        sx={{backgroundColor:'transparent',
            border:0,
        fontSize:15,
        p:1.5,
        }}
        >
        Certified that the particulars given above are true and correct For <b>{organization.organizationName}</b>
        </Item>
        <Item  sx={{
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            flexDirection:'column',
            height:100,
            backgroundColor:'transparent',
            border:0
            
        }} >
        <Box
      component="img"
      display={'flex'}
      alignItems={'start'}
      justifyContent={'center'}
      sx={{
        height: 80,
        width: 250,
        
      }}
      alt="Ram Kumar Signature"
      src={ramSignature}
    />
    Authorised Signatory
        </Item>
        
      </Grid>
        </Grid>
       
        
        <Container
        minWidth="xl"
        sx={{
            backgroundColor:'#d9d9d9',
            display:'flex',
            alignItems:'center',
            justifyContent:'start',
            mt:1,
            py:1
        }}
        >
            <Box
            sx={{
                display:'flex',
            alignItems:'center',
            justifyContent:'space-between',
            width:"60%"
            }}
            >
            <Typography 



variant='h3'
align='start'
sx={{
    fontSize:16,
    fontWeight:'400',
    color:'common.black',
}}
>
Computer Generated Invoice
</Typography>
<Typography 



variant='h3'
align='center'
sx={{
    fontSize:17,
    fontWeight:'bold',
    color:'common.black',
    textTransform:'uppercase'
}}
>
FOR {type}
</Typography>
            </Box>
        </Container>
    </>
  )
}
