import { Divider, 
    List,
     ListItem,
      Typography,
      ListItemButton,
      ListItemText,
      ListItemIcon,
      Collapse,
      Grid,
      Box

    } from '@mui/material';
import React, { Children } from 'react';

import DashboardIcon from '@mui/icons-material/Dashboard';
import {ExpandLess,ExpandMore,StarBorder,Close,Logout,Menu,CorporateFare,Person,Add,Label,Settings,ShoppingCart,AccountBalance,Receipt,CalendarMonth, SettingsInputSvideoTwoTone} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';

export default function Sidebar({Children}) {
  const navigate = useNavigate();
    const [open, setOpen] = React.useState({
        organization1: false,
        customer: false,
        items: false,
        session: false,
        bankDetail: false,
        buyer: false
    });
    const [menuOpen, setMenuOpen] = React.useState(true);
    const handleToggle = (key) => {
        setOpen((prevOpen) => ({
            ...prevOpen,
            [key]: !prevOpen[key],
        }));
    };

    const handleMenuClick = () =>{
        setMenuOpen(!menuOpen);
    }
    const handleLogout = () => {
      if(window.confirm('Are You Sure Want To Logout ?')){
        localStorage.removeItem('accessToken');
      navigate('/login');
      }
  };
   
  return (
    <>
    {
        (menuOpen) ? <Grid item xs={8} md={3} sx={{backgroundColor:'#BE5985',height:'auto',minHeight:{
            xs:0,
            md:1050,
        }}} >
        <Box sx={
            {
                display:'flex',
                justifyContent:'space-between',
                alignItems:'center',
                mx:3,
                mt:1
            }
        } >
            <Typography variant="h5" align='center' color="common.white" sx={{
                fontSize:{
                    xs:32,
                    sm:20,
                },
                display:{
                    xs:'block',
                    sm:'none',
                },
                fontWeight:'bold',
            }} >
             Admin
            </Typography>
            <Typography variant="h5" align='center' color="common.white" sx={{
                fontSize:{
                    xs:28,
                    sm:25,
                },
                display:{
                    xs:'none',
                    sm:'block',
                },
                fontWeight:'bold',
            }} >
          
            </Typography>
                
            <Close onClick={handleMenuClick} sx={{
                color:'common.white',
                fontSize:30,
                cursor:'pointer',
                display:{
                    md:'none',
                    xs:'flex',
                }
            }}
             />
        </Box>
        <List>
            <Link to="/" >
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <DashboardIcon  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
            </Link>
            <ListItem>
            <ListItemButton onClick={()=>handleToggle('organization1')}>
            <ListItemIcon>
              <CorporateFare sx={{color:'common.white'}} />
            </ListItemIcon>
            <ListItemText sx={{color:'common.white'}} primary="Organization" />
            {open.organization1 ? <ExpandLess sx={{color:'common.white'}} /> : <ExpandMore sx={{color:'common.white'}} />}
          </ListItemButton>
           
            </ListItem>
            <Collapse in={open.organization1} timeout="auto" unmountOnExit>
            <Link to="/addorganization" >
            <List  component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}}  primary="Add Organization" />
              </ListItemButton>
            </List>
            </Link>
            <Link to="/organizations" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Manage Organizations" />
              </ListItemButton>
            </List>
            </Link>
          </Collapse>
          <ListItem>
            <ListItemButton onClick={()=>handleToggle('customer')}>
            <ListItemIcon>
              <Person sx={{color:'common.white'}} />
            </ListItemIcon>
            <ListItemText sx={{color:'common.white'}} primary="Customer" />
            {open.customer ? <ExpandLess sx={{color:'common.white'}} /> : <ExpandMore sx={{color:'common.white'}} />}
          </ListItemButton>
           
            </ListItem>
            <Collapse in={open.customer} timeout="auto" unmountOnExit>
            <Link to="/addcustomer" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Add Customer" />
              </ListItemButton>
            </List>
            </Link>
            <Link to="/customers" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Manage Customers" />
              </ListItemButton>
            </List>
            </Link>
          </Collapse>
          <ListItem>
            <ListItemButton onClick={()=>handleToggle('buyer')}>
            <ListItemIcon>
              <ShoppingCart sx={{color:'common.white'}} />
            </ListItemIcon>
            <ListItemText sx={{color:'common.white'}} primary="Buyer" />
            {open.buyer ? <ExpandLess sx={{color:'common.white'}} /> : <ExpandMore sx={{color:'common.white'}} />}
          </ListItemButton>
           
            </ListItem>
            <Collapse in={open.buyer} timeout="auto" unmountOnExit>
            <Link to="/addbuyer" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Add Buyer" />
              </ListItemButton>
            </List>
            </Link>
            <Link to="/buyers" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Manage Buyers" />
              </ListItemButton>
            </List>
            </Link>
          </Collapse>
          <ListItem>
            <ListItemButton onClick={()=>handleToggle('items')}>
            <ListItemIcon>
              <Add sx={{color:'common.white'}} />
            </ListItemIcon>
            <ListItemText sx={{color:'common.white'}} primary="Item" />
            {open.items ? <ExpandLess sx={{color:'common.white'}} /> : <ExpandMore sx={{color:'common.white'}} />}
          </ListItemButton>
           
            </ListItem>
            <Collapse in={open.items} timeout="auto" unmountOnExit>
            <Link to="/additem" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Add Item" />
              </ListItemButton>
            </List>
            </Link>
            <Link to="/items" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Manage Items" />
              </ListItemButton>
            </List>
            </Link>
          </Collapse>
          <Link to="/salesInvoice" >
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <Receipt  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText primary="Sales Invoice" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
            </Link>
          <Link to="/purchaseInvoice" >
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <Receipt  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText primary="Purchase Invoice" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
            </Link>
            <ListItem>
            <ListItemButton onClick={()=>handleToggle('session')}>
            <ListItemIcon>
              <CalendarMonth sx={{color:'common.white'}} />
            </ListItemIcon>
            <ListItemText sx={{color:'common.white'}} primary="Session" />
            {open.session ? <ExpandLess sx={{color:'common.white'}} /> : <ExpandMore sx={{color:'common.white'}} />}
          </ListItemButton>
           
            </ListItem>
            <Collapse in={open.session} timeout="auto" unmountOnExit>
            <Link to="/addSession" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Add Session" />
              </ListItemButton>
            </List>
            </Link>
            <Link to="/sessions" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Manage Sessions" />
              </ListItemButton>
            </List>
            </Link>
          </Collapse>
          <Link to="/Invoices" >
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <Receipt  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText primary="Invoices" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
            </Link>
          <Link to="/Purchases" >
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <Receipt  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText primary="Purchases" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
            </Link>
          <Link to="/Reports" >
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <Receipt  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText primary="Reports" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
            </Link>
          <Link to="/gstReports">
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <Receipt  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText primary="Gst Report" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
            </Link>
            <ListItem>
            <ListItemButton onClick={()=>handleToggle('bankDetail')}>
            <ListItemIcon>
              <CalendarMonth sx={{color:'common.white'}} />
            </ListItemIcon>
            <ListItemText sx={{color:'common.white'}} primary="Bank Detail" />
            {open.bankDetail ? <ExpandLess sx={{color:'common.white'}} /> : <ExpandMore sx={{color:'common.white'}} />}
          </ListItemButton>
           
            </ListItem>
            <Collapse in={open.bankDetail} timeout="auto" unmountOnExit>
            <Link to="/addBankDetail" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="Add Bank Detail" />
              </ListItemButton>
            </List>
            </Link>
            <Link to="/BankDetails" >
            <List component="div" disablePadding>
              <ListItemButton sx={{ pl: 4 }}>
                <ListItemIcon>
                  <Label sx={{color:'common.white'}} />
                </ListItemIcon>
                <ListItemText sx={{color:'common.white'}} primary="BankDetails" />
              </ListItemButton>
            </List>
            </Link>
          </Collapse>
          
            <ListItem>
                <ListItemButton>
                    <ListItemIcon>
                        <Logout  sx={{color:'common.white'}}/>
                    </ListItemIcon>
                    <ListItemText onClick={handleLogout} primary="Logout" sx={{color:'common.white'}} />
                </ListItemButton>
           
            </ListItem>
           
        </List>
        </Grid> :
        <Box sx={{backgroundColor:'primary.dark',m:3,p:1,borderRadius:2}} >
        <Menu onClick={handleMenuClick} sx={{color:'common.white', fontSize:32}} />
        <Box sx={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center' }}>
      <Typography
        variant="h4"
        component="div"
        sx={{
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          color:'common.white',
          transform: 'rotate(180deg)', // Optional: Rotate the text if you want it to appear upright.
        }}
      >
       {Children}
      </Typography>
    </Box>
        </Box>
    }
    </>
  )
}
