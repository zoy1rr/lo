import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Register from './pages/register/Register'

function App() {
  return (
    <div>
       <BrowserRouter>
         <Routes>
           <Route path='/' element={<Home></Home>}></Route>
           <Route path='/auth/login' element={<Login></Login>}></Route>
           <Route path='/auth/register' element={<Register></Register>}></Route>
           <Route path='*' element={<h1 style={{color:"red",textAlign:"center",marginTop:"250px"}}> 404 Page Not found</h1>}></Route>
         </Routes>
       </BrowserRouter>
    </div>
  )
}

export default App