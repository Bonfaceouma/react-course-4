import { Routes ,Route,} from 'react-router'
import { useEffect,useState } from 'react'
import axios from 'axios'
import { HomePage } from './pages/home/HomePage'
import { OrdersPage } from './pages/OrdersPage'
import { CheckOutPage } from './pages/checkout/CheckOutPage'
import './App.css'

function App() {

  const [cart,setCart] =useState([])

  
    const loadCart = async()=>{
        const response = await axios.get('/api/cart-items?expand=product')
         
            setCart(response.data)
        
    }
  
  useEffect(()=>{

     loadCart();    

  },[])
   

  return (
    <Routes>
       <Route index element={<HomePage cart={cart} loadCart={loadCart}  />} />
       <Route path='/checkout' element={<CheckOutPage cart = {cart}  loadCart={loadCart} />} />
       <Route path='/orders' element={<OrdersPage cart={cart} />}/>
    </Routes>
    
  )
}

export default App
