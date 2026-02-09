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
export default function AddOrganization() {
  const [organizationId, setOrganizationId] = React.useState(1);
  const steps = ["Add Organization", "Finish"];
  const [state, setState] = useState('');
  const [stateData, setStateData] = useState([]);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,

  } = useForm();

  const handleNext = async () => {
    const token = localStorage.getItem('accessToken');
    const res = await fetch('http://127.0.0.1:8000/api/organization',{
        method: 'GET',
        headers:{
          'authorization' : `Bearer ${token}`
        }
    });
    const result = await res.json();
    if(result.status){
      const oldOrganizationId = result.organization[0].organization_id;
    setOrganizationId(oldOrganizationId + 1);
    setStateData(result.states);
      toast.success(result.message);
    }else{
      toast.error(result.message);
    }
    
    

  };

  const handleChange = (event) => {
    setState(event.target.value);
  };
  const formSubmit = async (data) => {
    const token = localStorage.getItem('accessToken');
   const newdata =  {...data,organization_id: organizationId};
    const res = await fetch('http://127.0.0.1:8000/api/organization',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'authorization' : `Bearer ${token}`
        },
        body: JSON.stringify(newdata)
    });
    const result = await res.json();
    if(result.status === true){
        navigate('/organizations');
        toast.success(result.message);
    }
    else{
        toast.error(result.message);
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
        <Sidebar Children={"Add Organization"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box component={"form"} onSubmit={handleSubmit(formSubmit)} sx={{}}>
            <Nav pageName={"Add Organization"} page={true} />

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
                Add Organization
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
                title="Add Organization"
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
                    id="organization_id"
                    name="organization_id"
                    label="Organization ID"
                    value={organizationId}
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
                    id="organizationName"
                    name="organizationName"
                    label="Organization Name"
                    {...register('organizationName',{required:true})}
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
                    id="ownerName"
                    name="ownerName"
                    label="Owner Name"
                    {...register('ownerName',{required:true})}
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
                    id="email"
                    name="email"
                    label="Email ID"
                    {...register('email',{required:true})}
                    type="email"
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
                    required
                    id="pincode"
                    name="pincode"
                    label="Pincode"
                    {...register('pincode',{required:true})}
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
              </CardContent>
              <CardActions
                sx={{ display: "flex", justifyContent: "center", mb: 4 }}
              >
                <Button type="submit" variant="outlined">
                  Add Organization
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
