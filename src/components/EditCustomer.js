import React, { useEffect } from "react";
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
} from "@mui/material";
import Sidebar from "./Sidebar";
import Nav from "./Nav";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
export default function EditCustomer() {
  const [customerId, setCustomerId] = React.useState(1);
  const steps = ["Add Customer", "Update Customer" , "Finish"];
  const navigate = useNavigate();
  const params = useParams();
  const {
    register,
    handleSubmit,
    reset,

    formState: { errors },
  } = useForm();

  const handleNext = async () => {
    const token = localStorage.getItem('accessToken');
    const res = await fetch('http://127.0.0.1:8000/api/customer',{
        method: 'GET',
        headers:{
          'Authorization': `Bearer ${token}`
        }
    });
    const result = await res.json();
    const oldCustomerId = result.customer[0].customer_id;
    setCustomerId(oldCustomerId + 1);
  };


  const formSubmit = async (data) => {
    const token = localStorage.getItem('accessToken');
    const res = await fetch('http://127.0.0.1:8000/api/customer/'+params.id,{
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'authorization' : `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });
    const result = await res.json();
    if(result.status === true){
        navigate('/customers');
        toast.success(result.message);
    }
    else{
      toast.error(result.message);
    }
    
    
  }

  const fetchCustomer = async () =>{
    const token = localStorage.getItem('accessToken');
    const res = await fetch('http://127.0.0.1:8000/api/customer/'+ params.id,{
      headers:{
        'Authorization': `Bearer ${token}`
      }
    }
    );
    const result = await res.json();
    if(result.status === true){
      reset(result.data);
      toast.success(result.message);
    }
    else{
      toast.error(result.message);
      navigate('/customers');
    }
  }

  useEffect(()=>{
    handleNext();
    fetchCustomer();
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
        <Sidebar Children={"Update Customer"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box component={"form"} onSubmit={handleSubmit(formSubmit)} sx={{}}>
            <Nav pageName={"Update Customer"} page={true} />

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
                Update Customer
              </Typography>
              <Stepper
              activeStep={1}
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
                  <Step key={label}  >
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
                title="Update Customer"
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
                    {...register('customer_id',{required:true})}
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
                  <TextField
                    required
                    id="state"
                    name="state"
                    
                    {...register('state',{required:true})}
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
                    
                    {...register('gstNumber',{required:true})}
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
                  Update Customer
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
