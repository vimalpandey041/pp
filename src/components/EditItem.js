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
export default function EditItem() {
  const [itemId, setItemId] = React.useState(1);
  const steps = ["Add Item", "Update Item" , "Finish"];
  const navigate = useNavigate();
  const params = useParams();
  const {
    register,
    handleSubmit,
    reset,

    formState: { errors },
  } = useForm();

  const handleNext = async () => {
    const res = await fetch('http://127.0.0.1:8000/api/item',{
        method: 'GET',
    });
    const result = await res.json();
    const oldItemId = result.item[0].item_id;
    setItemId(oldItemId + 1);
  };


  const formSubmit = async (data) => {
   
    const res = await fetch('http://127.0.0.1:8000/api/item/'+params.id,{
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    const result = await res.json();
    if(result.status === true){
        navigate('/items');
        toast('Item Updated successfully');
    }
    else{
        toast('Failed to Update Item');
    }
    
    
  }

  const fetchCustomer = async () =>{
    const res = await fetch('http://127.0.0.1:8000/api/item/'+ params.id);
    const result = await res.json();
    if(result.status === true){
      reset(result.data);
    }
    else{
      toast('Failed to fetch Item');
      navigate('/items');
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
        <Sidebar Children={"Update Item"} />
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
                Update Item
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
                title="Update Item"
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
                    id="item_id"
                    name="item_id"
                    {...register('item_id',{required:true})}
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
                    id="itemName"
                    name="itemName"
                    
                    {...register('itemName',{required:true})}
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
                    id="hsnCode"
                    name="hsnCode"
                    
                    {...register('hsnCode',{required:true})}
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
                    id="price"
                    name="price"
                    
                    {...register('price',{required:true})}
                    type="number"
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
                  Update Item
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
