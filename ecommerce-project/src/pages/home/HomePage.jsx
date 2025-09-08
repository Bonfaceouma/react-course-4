import axios from 'axios';
//import { formatMoney } from '../utils/money';
import { useEffect,useState } from 'react';
import { Header } from '../../components/Header';
import './HomePage.css';

import { ProductsGrid } from './ProductsGrid';

export function HomePage({cart}) {

    //acessing the data from the backend instead of our javascript file

    const [products,setProducts] = useState([])

    

    useEffect(()=>{
               axios.get('/api/products')
       .then((response)=>{
        setProducts(response.data)
       });

       // getting request fo cart data from the backend

      
    },[])
        return (
        <>
            <title>Ecommerce project</title>

            <Header cart = {cart} />
            <div className="home-page">
                <ProductsGrid products={products}/>
            </div>
        </>
    );
}