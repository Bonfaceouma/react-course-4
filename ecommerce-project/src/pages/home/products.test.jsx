import {it ,expect , describe ,vi} from 'vitest';
import { render , screen } from '@testing-library/react';
import { Product} from './products' ;


// Here we are testing all the functions used in prodct component

// note a component is also a function but in React

// Remember It() is always used to initialize/start a test

describe('products component' ,()=>{
      it('display the product details correctly',()=>{
        const product = {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      stars: 4.5,
      count: 87
    },
    priceCents: 1090,
    keywords: ["socks", "sports", "apparel"]

  };

       const loadCart = vi.fn();
        render(<Product product={product}  loadCart={loadCart}/>);
// here we are creating a fake function to mock 
// load cart and check whether product details are displayed correctly
       expect( 
        screen.getByText('Black and Gray Athletic Cotton Socks - 6 Pairs')
    ).toBeInTheDocument();
 
    // here we are checking if the product price is displayed correctly
    expect(
      screen.getByText('$10.90')
    ).toBeInTheDocument();

    // here we  are checking if the image is displayed correctly

    expect(
      screen.getByTestId('product-image')
    ).toHaveAttribute('src' , 'images/products/athletic-cotton-socks-6-pairs.jpg');

    // here we are checking for the rating image displayed correctly
    
    expect(
      screen.getByTestId('product-rating-star-image')
    ).toHaveAttribute('src','images/ratings/rating-45.png')

    // here we are checking if the rating count is displayed correctly

    expect(
      screen.getByText('87')
    ).toBeInTheDocument();
      });
});



