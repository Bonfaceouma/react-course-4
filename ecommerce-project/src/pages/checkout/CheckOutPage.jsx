import axios from 'axios';
import { OrderSummary } from './orderSummary';
import { useState, useEffect } from 'react';

import './checkout-header.css';
import './CheckOutPage.css';
import { PaymentSummary } from './PaymentSummary';

//import { useActionData } from 'react-router';

export function CheckOutPage({ cart , loadCart}) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);

    // creating a state for the payment summary

    const [paymentSummary, setPaymentSummary] = useState(null);

    useEffect(() => {

        const fetchCheckOutData = async()=>{
          const response = await axios.get('api/delivery-options?expand=estimatedDeliveryTime')
            
                setDeliveryOptions(response.data)
            

     
        }
        
           // using axios to get the payment summery
           
        const fetchPymentSummaryData = async()=>{
               const response = await axios.get('/api/payment-summary')
            
                setPaymentSummary(response.data);
            
        }
       
        fetchCheckOutData()
        fetchPymentSummaryData()
            }, [cart]);
    return (
        <>
            <title>Checkout</title>
            <div className="checkout-header">
                <div className="header-content">
                    <div className="checkout-header-left-section">
                        <a href="/">
                            <img className="logo" src="images/logo.png" />
                            <img className="mobile-logo" src="images/mobile-logo.png" />
                        </a>
                    </div>

                    <div className="checkout-header-middle-section">
                        Checkout (<a className="return-to-home-link"
                            href="/">3 items</a>)
                    </div>

                    <div className="checkout-header-right-section">
                        <img src="images/icons/checkout-lock-icon.png" />
                    </div>
                </div>
            </div>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                   <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

                   <PaymentSummary paymentSummary = {paymentSummary}  loadCart={loadCart} />

                 
                </div>
            </div>
        </>
    );
}