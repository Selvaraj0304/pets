import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './components/Register';
import Login from "./components/Login";
import Home from './components/Home';

const Routing = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Register/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
    </Routes>
    </BrowserRouter>
  )
}  

export default Routing