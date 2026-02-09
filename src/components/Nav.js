import { Box, Container, Breadcrumbs,Divider,Link, Typography } from '@mui/material'
import React, { useContext, useEffect } from 'react'
import {KeyboardArrowRight} from '@mui/icons-material';
import { UserContext,UserProvider } from '../Contexts/UserContext';

export default function Nav({pageName,page}) {
  const { user } = useContext(UserContext);

    const breadcrumbs = [
        <Link underline="hover" key="1" color="inherit" href="/" >
          Home
        </Link>,
        (page) ?
        <Link underline="hover" key="1" color="inherit" href="/" >
        Pages
      </Link>
      : '',
        <Typography key="3" color="text.primary">
          {pageName}
        </Typography>,
      ];

     const fetchUserDetail = async()=>{
      
      }

      useEffect(()=>{
        fetchUserDetail();
      },[])

  return (
    <>
    <Container maxWidth={false} sx={{
    display:{
        xs:"none",
        sm:'block',
    },
    mt:1,
    height:{
        xs:'60px',
        sm:'55px',
    },}} >
        <Box
        display={'flex'}
        justifyContent={'space-between'}
        alignItems={'center'}
        >
            <Breadcrumbs
  separator={<KeyboardArrowRight fontSize="small" />}
  aria-label="breadcrumb"
>
  {breadcrumbs}
</Breadcrumbs>
    <Typography variant="h4"  align='center' sx={{color:'primary.dark'
        ,my:1,
        fontSize:{
            sm:14,
        },
        display:{
            xs:'none',
            sm:'flex',
        },
        fontWeight:'bold'
        }}>
        Welcome!  {user.firstName} {user.lastName}
    </Typography>

        </Box>
        <Divider sx={{borderBottomWidth:3 ,mt:1, borderColor:'common.black' }} />
       
    </Container>
    
    </>
  )
}
