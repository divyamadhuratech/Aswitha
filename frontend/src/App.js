import { BrowserRouter, Routes, Route,Navigate } from "react-router-dom";
import Layout from "./components/layout/layout";
import Home from "./components/pages/Dashboard/dashboard";
import General from "./components/pages/Genral/general";
import PurchaseHome from "./components/pages/Purchase/purchasehome";
import {Toaster} from "react-hot-toast";
import ProductionHome from './components/pages/Production/ProductionHome'
import ProductionLayout from "./components/pages/Production/ProductionLayout";
import SalesModule from "./components/pages/Sales/salesmodule";
import ServiceModule from "./components/pages/Services/ServiceModule";
import Reports from "./components/pages/Reports/reports";
import AddNewCustomerModal from "./components/pages/Genral/customer";
import Spare from "./components/pages/Genral/sparedetails";
import Employee from "./components/pages/Genral/employee";
import Servicemodel from "./components/pages/Genral/servicedata";
import ExpenseData from "./components/pages/Genral/expensedata";
import PurchaseLayout from "./components/layout/purchaselayout";
import Stock from "./components/pages/Purchase/stockpage";
import SupplierBills from "./components/pages/Purchase/supplierbills";
import Purchasereports from "./components/pages/Purchase/purchasereport";
import Taxpurchaseentry from "./components/pages/Purchase/Taxpurchaseentry";
import Purchaseorder from "./components/pages/Purchase/Purchaseorder";
import Billpayment from "./components/pages/Purchase/Billpayment";
import Debitnote from "./components/pages/Purchase/Debitnote";
import SupplierAdvance from "./components/pages/Purchase/SupplierAdvance";
import Pstock from "./components/pages/Production/Pstock";
import Entry from "./components/pages/Production/ProductionEntry";
import SalesLayout from "./components/pages/Sales/SalesLayout";
import Quotations from "./components/pages/Sales/Quotations";
import PerformInvoice from "./components/pages/Sales/PerformInvoice";
import SalesDcEntry from "./components/pages/Sales/SalesDcEntry";
import SalesInvoice from "./components/pages/Sales/SalesInvoice";


function App() {

  if(!localStorage.getItem("adminPassword")){
  localStorage.setItem("adminPassword","Ashwitha@123");
}
  return (
    <BrowserRouter>
          <Toaster position="top-right" reverseOrder={false}/>

      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="general" element={<General />}>
             <Route index element={<Navigate to="customer" replace />} />
            <Route path="customer" element={<AddNewCustomerModal/>}/>
             <Route path="spare" element={<Spare/>}/>
            <Route path="services" element={<Servicemodel/>}/> 
            <Route path="expense" element={<ExpenseData/>}/>
            <Route path="employee" element={<Employee/>}/>
{/* purchase module */}
           </Route>
           <Route path="purchase" element={<PurchaseLayout />}>
           <Route index element={<PurchaseHome/>} />
            <Route path="stock" element={<Stock />} />
            <Route path="bills" element={<SupplierBills/>}/>
            <Route path="reportss" element={<Purchasereports/>}/>
            <Route path="tax" element={<Taxpurchaseentry/>}/>
            <Route path="orders" element={<Purchaseorder/>}/>
            <Route path="bill" element={<Billpayment/>}/>
            <Route path="debit" element={<Debitnote/>}/>
            <Route path="supplier" element={<SupplierAdvance/>}/>
          </Route>

<Route path="production" element={<ProductionLayout />}>
  <Route index element={<ProductionHome />} />
  <Route path="pstock" element={<Pstock />} />
  <Route path="entry" element={<Entry/>} />
</Route>

      <Route  path="sales" element={<SalesLayout />}>
          <Route index element={<SalesModule/>}/>
          <Route path="quotations" element={<Quotations/>}/>
          <Route path="perform" element={<PerformInvoice/>}/>
          <Route  path="sde" element={<SalesDcEntry/>}/>
          <Route path="slsinvc" element={<SalesInvoice/>}/>
      </Route>
        
          <Route path="services" element={<ServiceModule/>}/>
          <Route path="reports" element={<Reports/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
