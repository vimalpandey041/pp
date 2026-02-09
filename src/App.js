import { Route, Routes } from "react-router-dom";
import Login from "./components/login";
import Register from "./components/register";
import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';
import ProtectedRoute from "./guards/ProtectedRoute";
import Home from "./components/home";
import PublicRoute from "./guards/PublicRoute";
import AddOrganization from "./components/AddOrganization";
import Organizations from "./components/Organizations";
import EditOrganization from "./components/EditOrganization";
import AddCustomer from "./components/AddCustomer";
import Customers from "./components/Customers";
import CustomerDetail from "./components/CustomerDetail";
import BuyerDetail from "./components/BuyerDetail";
import EditCustomer from "./components/EditCustomer";
import AddBuyer from "./components/AddBuyer";
import Buyers from "./components/Buyers";
import EditBuyer from "./components/EditBuyer";
import AddItem from "./components/AddItem";
import Items from "./components/Items";
import EditItem from "./components/EditItem";
import SalesInvoice from "./components/SalesInvoice";
import AddSession from "./components/AddSession";
import Sessions from "./components/Sessions";
import AddBankDetail from "./components/AddBankDetail";
import BankDetails from "./components/BankDetails";
import Invoices from "./components/Invoices";
import { useState } from "react";
import { UserProvider } from "./Contexts/UserContext";
import InvoicePage from "./components/InvoicePage";
import PurchasePage from "./components/PurchasePage";
import PrintInvoice from "./components/PrintInvoice";
import Purchases from "./components/Purchases";
import GstReports from "./components/GstReports";
import GstReportDetail from "./components/GstReportDetail";
import Reports from "./components/Reports";
import ReportDetail from "./components/ReportDetail";
import PurchaseInvoice from "./components/PurchaseInvoice";

function App() {
  
  return (
    <>
   <UserProvider>
   <Routes>
     
     <Route path='/login' element={<PublicRoute><Login  /></PublicRoute>} />
     <Route path='/register' element={<PublicRoute><Register  /></PublicRoute>} />
     <Route path='/' element={<ProtectedRoute> <Home  /> </ProtectedRoute>} />
     <Route path='/addorganization' element={<ProtectedRoute> <AddOrganization/> </ProtectedRoute>} />
     <Route path='/editorganization/:id' element={<ProtectedRoute> <EditOrganization/> </ProtectedRoute>} />
     <Route path='/organizations' element={<ProtectedRoute> <Organizations/> </ProtectedRoute>} />
     <Route path='/addcustomer' element={<ProtectedRoute><AddCustomer/>  </ProtectedRoute>} />
     <Route path='/editcustomer/:id' element={<ProtectedRoute><EditCustomer/>  </ProtectedRoute> } />
     <Route path='/customers' element={<ProtectedRoute> <Customers/> </ProtectedRoute>} />
     <Route path='/customerDetail/:id' element={<ProtectedRoute> <CustomerDetail/> </ProtectedRoute>} />
     <Route path='/addbuyer' element={<ProtectedRoute><AddBuyer/>  </ProtectedRoute>} />
     <Route path='/buyers' element={<ProtectedRoute> <Buyers/> </ProtectedRoute>} />
     <Route path='/buyerDetail/:id' element={<ProtectedRoute> <BuyerDetail/> </ProtectedRoute>} />
     <Route path='/editbuyer/:id' element={<ProtectedRoute><EditBuyer/>  </ProtectedRoute> } />
     <Route path='/additem' element={<ProtectedRoute> <AddItem/> </ProtectedRoute>} />
     <Route path='/edititem/:id' element={<ProtectedRoute> <EditItem/>  </ProtectedRoute>} />
     <Route path='/items' element={<ProtectedRoute> <Items/> </ProtectedRoute>} />
     <Route path='/salesInvoice' element={<ProtectedRoute> <SalesInvoice/> </ProtectedRoute>} />
     <Route path='/purchaseInvoice' element={<ProtectedRoute> <PurchaseInvoice/> </ProtectedRoute>} />
     <Route path='/addSession' element={<ProtectedRoute> <AddSession/> </ProtectedRoute>} />
     <Route path='/sessions' element={<ProtectedRoute> <Sessions/> </ProtectedRoute>} />
     <Route path='/addBankDetail' element={<ProtectedRoute> <AddBankDetail /> </ProtectedRoute>} />
     <Route path='/BankDetails' element={<ProtectedRoute> <BankDetails/> </ProtectedRoute>} />
     <Route path='/Invoices' element={<ProtectedRoute> <Invoices/> </ProtectedRoute>} />
     <Route path='/Purchases' element={<ProtectedRoute> <Purchases/> </ProtectedRoute>} />
     <Route path='/gstReports' element={<ProtectedRoute> <GstReports/> </ProtectedRoute>} />
     <Route path='/gstReportDetail/:title' element={<ProtectedRoute> <GstReportDetail/> </ProtectedRoute>} />
     <Route path='/Reports' element={<ProtectedRoute> <Reports/> </ProtectedRoute>} />
     <Route path='/reportDetail/:title' element={<ProtectedRoute> <ReportDetail/> </ProtectedRoute>} />
     <Route path='/Invoice/:title' element={<ProtectedRoute> <InvoicePage/> </ProtectedRoute>} />
     <Route path='/Purchases/:title' element={<ProtectedRoute> <PurchasePage/> </ProtectedRoute>} />
     <Route path='/PrintInvoice/:title/:type/:id' element={<ProtectedRoute> <PrintInvoice/> </ProtectedRoute>} />
   </Routes>
   </UserProvider>
    <ToastContainer/>
    </>
  );
}

export default App;
