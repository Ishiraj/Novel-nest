import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Home from "../pages/Home";
import Books from "../pages/Books";
import Contact from "../pages/Contact";
import ViewAll from "./Viewall";
import BooksDetail from "./BooksDetails";
import ButtonDetails from "./ButtonDetails";
import Viewall1 from "./Viewall1";
import Cart from "../pages/Cart";
import SignUp from "./loginComponents/SignUp";
import Login from "./loginComponents/Login";
import AdminPanel from "../pages/AdminPanel";
import ProtectedRoute from "../pages/ProtectedRoute";
import AdminRoute from "../pages/AdminRoute";
import Wishlist from "./Wishlist";


export default function Routing(){
    return(
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/books" element={<Books/>}/>
            <Route path="/contact" element={<Contact/>}/>   
             <Route path="/viewall" element={<ViewAll />} /> 
             <Route path="/viewall1" element={<Viewall1 />} /> 
             <Route path="/book/:id" element={<BooksDetail />} />
             <Route path="/buttonDetails/:id" element={<ButtonDetails />} />
             <Route path="/cart" element={<Cart />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/login" element={<Login />} />
               <Route path="/admin" element={<AdminPanel />} />
               <Route path="/ProtectedRoute" element={<ProtectedRoute />} />
               <Route path="/AdminRoute" element={<AdminRoute />} />
               <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
    );
}