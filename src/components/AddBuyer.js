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
  Button,
  Select,
  MenuItem,
} from "@mui/material";
import Sidebar from "./Sidebar";
import Nav from "./Nav";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function AddBuyer() {
  const [buyerId, setBuyerId] = React.useState(1);
  const steps = ["Add Buyer", "Finish"];
  const [state, setState] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [stateData, setStateData] = useState([]);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,

  } = useForm();
  const handleChange = (event) => {
    setState(event.target.value);
    const code = stateData.find((data)=>data.state === event.target.value);
   setStateCode(code.code);
  };

  const handleNext = async () => {
    const res = await fetch('http://127.0.0.1:8000/api/buyer',{
        method: 'GET',
    });
    const result = await res.json();
    setStateData(result.states);


    if(result.status === true){
        const oldBuyerId = result.buyer[0].buyer_id;
        setBuyerId(oldBuyerId + 1);
    }
    
  
  };


  const formSubmit = async (data) => {
   const newdata =  {...data,buyer_id: buyerId};
    const res = await fetch('http://127.0.0.1:8000/api/buyer',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newdata)
    });
    const result = await res.json();
    if(result.status === true){
        navigate('/addbuyer');
        toast('Buyer added successfully');
        window.location.reload();
    }
    else{
        toast('Failed to add Buyer');
    }
    
    
  }

  useEffect(()=>{
    handleNext();
  },[])
  return (
    <>
      <Grid
        container
        spacing={2}
        sx={{
          overflowX: "hidden",
        }}
      >
        <Sidebar Children={"Add Buyer"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box component={"form"} onSubmit={handleSubmit(formSubmit)} sx={{}}>
            <Nav pageName={"Add Buyer"} page={true} />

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
                Add Buyer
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
                title="Add Buyer"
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
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    required
                    id="buyer_id"
                    name="buyer_id"
                    label="Buyer ID"
                    value={buyerId}
                    InputProps={{
                      readOnly: true,
                    }}
                    type="number"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    required
                    id="buyerName"
                    name="buyerName"
                    label="Buyer Name"
                    {...register('buyerName',{required:true})}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    required
                    id="mobileNumber"
                    name="mobileNumber"
                    label="Mobile Number"
                    {...register('mobileNumber',{required:true})}
                    type="number"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    required
                    id="address"
                    name="address"
                    label="Address"
                    {...register('address',{required:true})}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                fullWidth
  sx={{
    mx: {
      xs: -2,
      sm: 0,
    },
  }}
>
  <InputLabel id="state-label">State</InputLabel>
  <Select
    labelId="state-label"
    id="state"
    value={state} 
    {...register('state')}
    label="State"
    onChange={handleChange}
  >
   
    {stateData.map((data) => (
      <MenuItem key={data.code} value={data.state}>
        {data.state}
      </MenuItem>
    ))}
  </Select>
</FormControl>

                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    required
                    id="stateCode"
                    name="stateCode"
                    label="State Code"
                    value={stateCode}
                    {...register('stateCode',{required:true})}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    required
                    id="city"
                    name="city"
                    label="City"
                    {...register('city',{required:true})}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    required
                    id="gstNumber"
                    name="gstNumber"
                    label="GST Number"
                    {...register('gstNumber',{required:true})}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    
                    id="accountNumber"
                    name="accountNumber"
                    label="Account Number"
                    {...register('accountNumber')}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    
                    id="beneficiaryName"
                    name="beneficiaryName"
                    label="Beneficiary Name"
                    {...register('beneficiaryName')}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    
                    id="ifscCode"
                    name="ifscCode"
                    label="IFSC Code"
                    {...register('ifscCode')}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
                <FormControl
                  fullWidth
                  sx={{
                    mx: {
                      xs: -2,
                      sm: 0,
                    },
                  }}
                >
                  <TextField
                    
                    id="bankName"
                    name="bankName"
                    label="Bank Name"
                    {...register('bankName')}
                    type="text"
                    size="normal"
                    fullWidth
                    sx={{ my: 1 }}
                  />
                </FormControl>
              </CardContent>
              <CardActions
                sx={{ display: "flex", justifyContent: "center", mb: 4 }}
              >
                <Button type="submit" variant="outlined">
                  Add Buyer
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
