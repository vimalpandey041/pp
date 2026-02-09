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
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function AddItem() {
  const [itemId, setItemId] = React.useState(1);
  const steps = ["Add Item", "Finish"];
  const navigate = useNavigate();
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
    if(result.status === true){
        const oldItemId = result.item[0].item_id;
        setItemId(oldItemId + 1);
    }
    
  
  };


  const formSubmit = async (data) => {
   const newdata =  {...data,item_id: itemId};
    const res = await fetch('http://127.0.0.1:8000/api/item',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newdata)
    });
    const result = await res.json();
    if (result.status === true) {
      toast('Item added successfully');
      navigate('/additem');
      reset();
      window.location.reload();
    } else {
      if (result.message.includes('Duplicate entry')) {
        toast('Item with the same name already exists');
      } else {
        toast(result.message || 'Failed to add Item');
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
        <Sidebar Children={"Add Item"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box component={"form"} onSubmit={handleSubmit(formSubmit)} sx={{}}>
            <Nav pageName={"Add Item"} page={true} />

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
                Add Item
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
                title="Add Item"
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
                    label="Item ID"
                    value={itemId}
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
                    label="Item Name"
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
                    
                    id="hsnCode"
                    name="hsnCode"
                    label="HSN Code"
                    {...register('hsnCode')}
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
                    label="Price"
                    {...register('price',{required:true})}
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
                  Add Item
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
