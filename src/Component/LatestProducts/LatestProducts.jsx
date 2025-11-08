import React, { use } from 'react';
import Product from './Product';

const LatestProducts = ({ latestProductsData }) => {
    const products = use(latestProductsData)
    // console.log(products)
    return (
        <div>
            <p className='text-2xl text-center font-bold'>Recent <samp className='text-purple-500'>Products</samp></p>
            <div className='grid grid-cols-3 w-11/12 mx-auto'>
                {
                    products.map(product => <Product key={product._id} product={product}></Product>)
                }
            </div>
        </div>
    );
};

export default LatestProducts;