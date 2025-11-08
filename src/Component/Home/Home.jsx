import React from 'react';
import LatestProducts from '../LatestProducts/LatestProducts';
import Hero from '../Hero/Hero';

const latestProductsData = fetch("http://localhost:3000/latest-products")
    .then(res => res.json())
const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <LatestProducts latestProductsData={latestProductsData}></LatestProducts>
        </div>
    );
};

export default Home;