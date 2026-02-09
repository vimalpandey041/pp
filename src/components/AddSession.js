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
  FormControl,
  Button,
} from "@mui/material";
import Sidebar from "./Sidebar";
import Nav from "./Nav";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
export default function AddSession() {
  const [sessionId, setSessionId] = React.useState(1);
  const steps = ["Add Session", "Finish"];
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
  } = useForm();

  const handleNext = async () => {
    const res = await fetch('http://127.0.0.1:8000/api/session',{
        method: 'GET',
    });
    const result = await res.json();
    if(result.status === true){
        const oldSessionId = result.sessionList[0].session_id;
        setSessionId(oldSessionId + 1);
    }
    
  
  };


  const formSubmit = async (data) => {
   const newdata =  {...data,session_id: sessionId};
    const res = await fetch('http://127.0.0.1:8000/api/session',{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newdata)
    });
    const result = await res.json();
    if(result.status === true){
        navigate('/sessions');
        toast('Session added successfully');
    }
    else{
        toast('Failed to add Session');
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
        <Sidebar Children={"Add Session"} />
        <Grid item xs={4} md={9} sx={{ backgroundColor: "common.white" }}>
          <Box component={"form"} onSubmit={handleSubmit(formSubmit)} sx={{}}>
            <Nav pageName={"Add Session"} page={true} />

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
                Add Session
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
                title="Add Session"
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
                    id="session_id"
                    name="session_id"
                    label="Session ID"
                    value={sessionId}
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
                    id="sessionYear"
                    name="sessionYear"
                    label="Session Year"
                    {...register('sessionYear',{required:true})}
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
                  Add Session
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
