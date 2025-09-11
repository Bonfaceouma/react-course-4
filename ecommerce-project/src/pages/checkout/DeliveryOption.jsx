import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import axios from "axios";

export function DeliveryOptions( {deliveryOptions , cartItem , loadCart}) {
    return (

        <div className="delivery-options">
            <div className="delivery-options-title">
                Choose a delivery option:
            </div>
            {deliveryOptions.map((deliveryOption) => {
                let priceString = 'FREE Shipping';

                if (deliveryOption.priceCents > 0) {
                    priceString = `${formatMoney(deliveryOption.priceCents)}-Shipping`
                }
                         
                const uodateDeliveryOption = async()=>{
                  await  axios.put(`api/cart-items/${cartItem.productId}`,{

                        // what data we can send to the backend to update
                        
                        deliveryOptionId: deliveryOption.id

                    });

                    await loadCart();
                }
                return (
                    <div key={deliveryOption.id} className="delivery-option"
                      onClick={uodateDeliveryOption}
                    >
                        <input type="radio"
                            checked={deliveryOption.id === cartItem.deliveryOptionId}
                            onChange={()=>{}}
                            className="delivery-option-input"
                            name={`delivery-option-${cartItem.productId}`} />
                        <div>
                            <div className="delivery-option-date">
                                {dayjs(deliveryOption.estimatedDeliveryTimesMs).format('ddd,MMMM,D')}
                            </div>
                            <div className="delivery-option-price">
                                {priceString}
                            </div>
                        </div>
                    </div>
                );
            })};

        </div>
    );
}