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
export default function AddCustomer() {
  const [customerId, setCustomerId] = React.useState(1);
  const steps = ["Add Customer", "Finish"];
  const [state, setState] = useState('');
  const [stateData, setStateData] = useState([]);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
  } = useForm();
  const handleChange = (event) => {
    setState(event.target.value);
  };

  const handleNext = async () => {
    const token = localStorage.getItem('accessToken');
    const res = await fetch('http://127.0.0.1:8000/api/customer',{
        method: 'GET',
        headers:{
          'authorization' : `Bearer ${token}`
        }
    });
    const result = await res.json();
    
    setStateData(result.states);


    if(result.status === true){
        const oldCustomerId = result.customer[0].customer_id;
        setCustomerId(oldCustomerId + 1);
    }
    
  
  };


  const formSubmit = async (data) => {
    const token = localStorage.getItem('accessToken');
   const newdata =  {...data,customer_id: customerId};
    const res = await fetch('http://127.0.0.1:8000/api/customer',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'authorization' : `Bearer ${token}`
        },
        body: JSON.stringify(newdata)
    });
    const result = await res.json();
    if (result.status === true) {
      toast.success(result.message);
      navigate('/addcustomer');
      setTimeout(()=>{
        window.location.reload();
      },500);
     
    } else {
      
      if (result.error) {
        Object.values(result.error).forEach((msgArray) => {
          msgArray.forEach((msg) => toast.error(msg));
        });
      } else {
        toast.error(result.message || 'Failed to add Customer');
      }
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
        <Sidebar Children={"Add Customer"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box component={"form"} onSubmit={handleSubmit(formSubmit)} sx={{}}>
            <Nav pageName={"Add Customer"} page={true} />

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
                Add Customer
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
                title="Add Customer"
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
                    id="customer_id"
                    name="customer_id"
                    label="Customer ID"
                    value={customerId}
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
                    id="customerName"
                    name="customerName"
                    label="Customer Name"
                    {...register('customerName',{required:true})}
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
                    
                    id="gstNumber"
                    name="gstNumber"
                    label="GST Number"
                    {...register('gstNumber')}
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
                  Add Customer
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
