
import Navbar from "./components/Navbar";

import Routing from "./components/Routing";

import { BrowserRouter } from "react-router-dom";



export default function App(){
  return(
    <>
    <BrowserRouter>
     <Navbar/>
     <Routing/>
    
     </BrowserRouter>
     
    </>
  );

}