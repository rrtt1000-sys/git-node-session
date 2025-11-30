


import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import All from "./components/products/All";
import Layout from "./shared/Layout";
import Login from './components/Login'
import Singel from './components/products/Singel'
import Add from './components/products/Add'
import Favorite from './components/products/Favorite'
import 'primereact/resources/themes/lara-light-teal/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import Home from './components/Home'
import Register from './components/Register'


function App() {
  return (

    <>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
            <Route path="all" element={<All />} />
            <Route path="singel/:idd" element={<Singel />} />

            <Route path="login" element={<Login />} />
            <Route path="addapartment" element={<Add />} />
            <Route path="register" element={<Register />} />
            <Route path="favorites" element={<Favorite />} />
            
          </Route>


        </Routes>
      </Router>


    </>

  );
}

export default App;
