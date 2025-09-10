import axios from 'axios';
//import { formatMoney } from '../utils/money';
import { useEffect,useState } from 'react';
import { Header } from '../../components/Header';
import './HomePage.css';

import { ProductsGrid } from './ProductsGrid';

export function HomePage({cart , loadCart }) {

    //acessing the data from the backend instead of our javascript file

    const [products,setProducts] = useState([])

    

    useEffect(()=>{
        const getHomeData = async()=>{
            const response = await axios.get('/api/products')

         setProducts(response.data)
    
        };
        
        getHomeData() 
       // getting request fo cart data from the backend

      
    },[])
        return (
        <>
            <title>Ecommerce project</title>

            <Header cart = {cart} />
            <div className="home-page">
                <ProductsGrid products={products} loadCart={loadCart} />
            </div>
        </>
    );
}