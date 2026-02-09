import React from 'react'
import { useNavigate } from 'react-router-dom';
import {Box, Grid, Typography} from '@mui/material';
import Sidebar from './Sidebar';
import Nav from './Nav';



export default function Home() {
    const navigate = useNavigate();
    
  return (
    <div>
       
      <Grid container spacing={2} >
        <Sidebar Children={'Dashboard'} />
        <Grid item xs={4} md={9} sx={{backgroundColor:'common.white', }} >
        
        <Box sx={{}} >
             <Nav pageName={'Dashboard'}  page={false}/>
        <Typography sx={{}}>
                content
            </Typography>
        </Box>
        </Grid>
      </Grid>
      
    </div>
  )
}
