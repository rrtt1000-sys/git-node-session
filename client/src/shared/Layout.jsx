
import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom"
import Header from './Header'
import Home from "../components/Home";

function layout() {
  
  return (
   
     <>
    
 <Header/>
 <Outlet/>

    
     </>
 
  );
}

export default layout;