import {Route, Routes, BrowserRouter as Router, Navigate} from 'react-router-dom'
import './App.css'
import ProductsDetail from './pages/ProductsDetail'
import Login from './pages/Login'
import Products from './pages/Products'
import Register from './pages/Register'
import ProductNew from './pages/ProductNew'
function App() {
  const isAuth = !!localStorage.getItem('token');
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={isAuth ? <Navigate to="/products" replace/> : <Navigate to="/login" replace/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dashboard' element={<Products/>}/>
        <Route path='/products/new' element={<ProductNew/>}/>
        <Route path='/products/:id' element={<ProductsDetail/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App
