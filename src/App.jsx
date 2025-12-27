import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './componens/Header'
import Footer from './componens/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import SingleProductDetails from './pages/SingleProductDetails'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Login from './pages/Login'
import 'bootstrap/dist/css/bootstrap.min.css';
import Logout from './pages/Logout'


function App() {

  return (
    <>
    <Header></Header>
    <main className='container-fluid'>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/products' element={<Products />} />
      <Route path='/productdetails/:productID' element={<ProductDetails />} />
      <Route path='/singleproductdetails' element={<SingleProductDetails />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/login' element={<Login />} />
      <Route path='/logout' element={<Logout />} />
      <Route path='/cart' element={<Cart />} />
    </Routes>
    </main>
    <Footer></Footer>
    </>
  )
}

export default App
