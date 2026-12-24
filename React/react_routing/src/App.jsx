import React from 'react'
import Header from './component/Header'
import Login from './pages/login'
import Register from './pages/Register'
import { BrowserRouter,Router,Route } from 'react-router-dom';""
function App() {
  return (
    <>
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/register" element={<Home/>}/>
        <Route path="/register"element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
    </BrowserRouter>
    
    <Login/>
    <Register/>
    </>
  )
}

export default App